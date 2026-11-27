import { flushPromises, mount } from '@vue/test-utils';
import {
  afterEach, beforeAll, beforeEach, describe, expect, it, vi,
} from 'vitest';
import { h, nextTick } from 'vue';
import MatDialog from '../../src/components/mat-dialog/MatDialog.vue';
import MatToolbar from '../../src/components/mat-toolbar/MatToolbar.vue';

beforeAll(() => {
  Object.defineProperty(HTMLDialogElement.prototype, 'show', {
    configurable: true,
    value() {
      this.setAttribute('open', '');
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value() {
      this.removeAttribute('open');
    },
  });
});

async function settleRender() {
  await nextTick();
  await nextTick();
}

function mockRootScrollbarWidth(width) {
  vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1000);
  vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000 + width);
}

describe('MatDialog', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(Element.prototype, 'getAnimations');
  });

  it('渲染 activator Slot，并在关闭完成后恢复触发器焦点', async () => {
    const wrapper = mount(MatDialog, {
      attachTo: document.body,
      props: {
        title: '确认操作',
      },
      slots: {
        activator: () => h('button', {
          id: 'dialog-activator',
          type: 'button',
        }, '打开 Dialog'),
      },
    });
    const activator = wrapper.get('#dialog-activator').element;

    activator.focus();
    await wrapper.setProps({ modelValue: true });
    await settleRender();

    expect(document.body.querySelector('dialog')).not.toBeNull();

    await wrapper.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);
    await nextTick();

    expect(document.activeElement).toBe(activator);
    wrapper.unmount();
  });

  it('activator Slot 渲染多个元素根节点时警告并请求关闭', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '无效触发器',
      },
      slots: {
        activator: () => [
          h('button', { type: 'button' }, '第一个'),
          h('button', { type: 'button' }, '第二个'),
        ],
      },
    });

    await settleRender();

    expect(document.body.querySelector('dialog')).toBeNull();
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(warning).toHaveBeenCalledWith(
      'MatDialog: activator Slot 必须只渲染一个当前 document 中的 HTMLElement 根节点',
    );

    wrapper.unmount();
  });

  it('通过 modelValue 打开，并在关闭动画完成后移除 DOM', async () => {
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '删除项目',
        content: '删除后无法恢复。',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');

    expect(element).not.toBeNull();
    expect(element.open).toBe(true);
    await vi.advanceTimersByTimeAsync(400);

    expect(wrapper.emitted('opened')).toHaveLength(1);

    await wrapper.setProps({ modelValue: false });

    expect(document.body.contains(element)).toBe(true);

    await vi.advanceTimersByTimeAsync(199);

    expect(document.body.contains(element)).toBe(true);

    await vi.advanceTimersByTimeAsync(1);

    expect(document.body.contains(element)).toBe(false);
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('等待浏览器报告的实际动画完成后再关闭', async () => {
    let finishCloseAnimation;
    const closeFinished = new Promise((resolve) => {
      finishCloseAnimation = resolve;
    });

    Object.defineProperty(Element.prototype, 'getAnimations', {
      configurable: true,
      value() {
        return this.classList.contains('mat-dialog--closing')
          ? [{
            finished: closeFinished,
            playState: 'running',
          }]
          : [{
            finished: Promise.resolve(),
            playState: 'running',
          }];
      },
    });

    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '实际动画',
      },
    });

    await settleRender();
    await flushPromises();

    const element = document.body.querySelector('dialog');

    expect(wrapper.emitted('opened')).toHaveLength(1);
    await wrapper.setProps({ modelValue: false });
    await nextTick();
    await vi.advanceTimersByTimeAsync(1000);

    expect(document.body.contains(element)).toBe(true);

    finishCloseAnimation();
    await flushPromises();
    await nextTick();

    expect(document.body.contains(element)).toBe(false);
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('不等待插槽内容中的子树动画，但仍等待对话框面板自身动画完成', async () => {
    let finishPanelClose;
    const panelCloseFinished = new Promise((resolve) => {
      finishPanelClose = resolve;
    });
    const forever = new Promise(() => {});

    Object.defineProperty(Element.prototype, 'getAnimations', {
      configurable: true,
      value(options = {}) {
        if (options.subtree) {
          return [{
            finished: forever,
            playState: 'running',
          }];
        }

        const isClosing = this.closest?.('.mat-dialog--closing') !== null;

        if (!isClosing || !this.classList.contains('mat-dialog__panel')) {
          return [];
        }

        return [{
          finished: panelCloseFinished,
          playState: 'running',
        }];
      },
    });

    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '加载对话框',
      },
      slots: {
        default: '<div data-test="slot-animation">加载中</div>',
      },
    });

    await settleRender();
    await flushPromises();
    expect(wrapper.emitted('opened')).toHaveLength(1);

    const element = document.body.querySelector('dialog');

    await wrapper.setProps({ modelValue: false });
    await nextTick();
    await vi.advanceTimersByTimeAsync(1000);

    expect(document.body.contains(element)).toBe(true);

    finishPanelClose();
    await flushPromises();
    await nextTick();

    expect(document.body.contains(element)).toBe(false);
    expect(wrapper.emitted('closed')).toHaveLength(1);
  });

  it('快速反向打开时取消尚未完成的关闭', async () => {
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '状态切换',
      },
    });

    await settleRender();
    await vi.advanceTimersByTimeAsync(400);
    await wrapper.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(100);
    await wrapper.setProps({ modelValue: true });
    await vi.advanceTimersByTimeAsync(400);

    expect(document.body.querySelector('dialog')).not.toBeNull();
    expect(wrapper.emitted('closed')).toBeUndefined();
    expect(wrapper.emitted('opened')).toHaveLength(2);
  });

  it('Dialog 堆叠期间锁定页面滚动，并在最后一层关闭后恢复根样式', async () => {
    mockRootScrollbarWidth(16);
    document.documentElement.style.overflow = 'scroll';
    document.documentElement.style.paddingInlineEnd = '7px';
    document.documentElement.style.scrollbarGutter = 'auto';
    const first = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '第一层',
      },
    });
    const second = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '第二层',
      },
    });

    await settleRender();

    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.documentElement.style.paddingInlineEnd).toBe('7px');
    expect(document.documentElement.style.scrollbarGutter).toBe('stable');

    await second.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);

    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.documentElement.style.scrollbarGutter).toBe('stable');

    await first.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);

    expect(document.documentElement.style.overflow).toBe('scroll');
    expect(document.documentElement.style.paddingInlineEnd).toBe('7px');
    expect(document.documentElement.style.scrollbarGutter).toBe('auto');
  });

  it('页面没有经典滚动条时不预留根滚动条槽位', async () => {
    mockRootScrollbarWidth(0);
    document.documentElement.style.scrollbarGutter = 'auto';
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '无页面滚动条',
      },
    });

    await settleRender();

    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(document.documentElement.style.scrollbarGutter).toBe('auto');

    await wrapper.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);

    expect(document.documentElement.style.scrollbarGutter).toBe('auto');
  });

  it('支持 attach，并将未消费属性透传给原生 dialog', async () => {
    const target = document.createElement('section');

    target.id = 'dialog-target';
    document.body.append(target);
    mount(MatDialog, {
      props: {
        modelValue: true,
        attach: '#dialog-target',
        title: '自定义目标',
      },
      attrs: {
        class: 'consumer-dialog',
        'aria-describedby': 'dialog-description',
      },
    });

    await settleRender();

    const element = target.querySelector('dialog');

    expect(element).not.toBeNull();
    expect(element.getAttribute('aria-describedby')).toBe('dialog-description');
  });

  it('attach 无效时警告并请求关闭', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        attach: '#missing-dialog-target',
        title: '无效目标',
      },
    });

    await settleRender();

    expect(document.body.querySelector('dialog')).toBeNull();
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(warning).toHaveBeenCalledWith(
      'MatDialog: attach 必须指向当前 document 中存在的 HTMLElement',
    );
  });

  it('width 只接受正数或非空 CSS 值', () => {
    expect(MatDialog.props.width.validator(720)).toBe(true);
    expect(MatDialog.props.width.validator('calc(100% - 32px)')).toBe(true);
    expect(MatDialog.props.width.validator('720')).toBe(true);
    expect(MatDialog.props.width.validator(0)).toBe(false);
    expect(MatDialog.props.width.validator('-1')).toBe(false);
    expect(MatDialog.props.width.validator(Number.POSITIVE_INFINITY)).toBe(false);
    expect(MatDialog.props.width.validator('')).toBe(false);
  });

  it('width 纯数字字符串按数字处理为 px', async () => {
    mount(MatDialog, {
      props: {
        modelValue: true,
        width: '720',
        title: '数字字符串宽度',
      },
    });
    await settleRender();

    const element = document.body.querySelector('dialog');
    const panel = element?.querySelector('.mat-dialog__panel');

    expect(panel.style.getPropertyValue('inline-size')).toContain('min(720px');
  });

  it('CSS.supports 拒绝非纯数字字符串时回退默认宽度，放行时通过', async () => {
    vi.stubGlobal('CSS', { supports: () => true });

    expect(MatDialog.props.width.validator('calc(100% - 32px)')).toBe(true);
    expect(MatDialog.props.width.validator('min(560px, 100%)')).toBe(true);

    vi.stubGlobal('CSS', { supports: () => false });

    expect(MatDialog.props.width.validator('calc(100% - 32px)')).toBe(false);

    mount(MatDialog, {
      props: {
        modelValue: true,
        width: 'calc(100% - 32px)',
        title: '非法宽度',
      },
    });
    await settleRender();

    const element = document.body.querySelector('dialog');

    expect(element.style.getPropertyValue('inline-size')).toBe('');
  });

  it('prop 内容优先于同名 Slot', async () => {
    mount(MatDialog, {
      props: {
        modelValue: true,
        title: '属性标题',
        content: '属性内容',
        icon: 'info',
      },
      slots: {
        title: 'Slot 标题',
        default: 'Slot 内容',
        icon: 'warning',
        actions: '<button class="slot-action">继续</button>',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');

    expect(element.textContent).toContain('属性标题');
    expect(element.textContent).toContain('属性内容');
    expect(element.textContent).toContain('info');
    expect(element.textContent).not.toContain('Slot 标题');
    expect(element.textContent).not.toContain('Slot 内容');
    expect(element.textContent).not.toContain('warning');
    expect(element.querySelector('.slot-action')).not.toBeNull();
  });

  it('fullScreen 使用固定头部且只有 content 区域承担滚动', async () => {
    mount(MatDialog, {
      props: {
        modelValue: true,
        fullScreen: true,
        title: '全屏编辑',
        content: '很长的正文',
      },
      slots: {
        actions: '<button>保存</button>',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');

    expect(element.querySelector('.mat-dialog__header')).not.toBeNull();
    expect(element.querySelector('.mat-dialog__content').textContent).toContain('很长的正文');
    expect(element.querySelector('.mat-dialog__actions').textContent).toContain('保存');
    expect(element.querySelector('.mat-dialog__close').getAttribute('aria-label')).toBe('关闭');
    expect(element.querySelector('.mat-spacer')).not.toBeNull();
  });

  it('closeOnBack=true 时 cancel、Escape 与帷幕点击都请求关闭', async () => {
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        closeOnBack: true,
        title: '关闭行为',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');
    const cancelEvent = new Event('cancel', { cancelable: true });

    element.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);

    const escapeEvent = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Escape',
    });

    element.dispatchEvent(escapeEvent);

    expect(escapeEvent.defaultPrevented).toBe(true);
    expect(wrapper.emitted('update:modelValue')).toHaveLength(2);

    element.getBoundingClientRect = () => ({
      bottom: 200,
      left: 100,
      right: 200,
      top: 100,
    });
    element.dispatchEvent(new Event('pointerdown', { bubbles: true }));

    expect(wrapper.emitted('update:modelValue')).toHaveLength(2);

    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(wrapper.emitted('update:modelValue')).toHaveLength(3);
  });

  it('面板内按下并在帷幕上松开时不请求关闭', async () => {
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        closeOnBack: true,
        title: '文本选择',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');
    const panel = element.querySelector('.mat-dialog__panel');

    panel.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('closeOnBack=false 时 Escape 只阻止原生关闭，不请求关闭', async () => {
    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '关闭行为',
      },
    });

    await settleRender();

    const element = document.body.querySelector('dialog');
    const cancelEvent = new Event('cancel', { cancelable: true });

    element.dispatchEvent(cancelEvent);

    expect(cancelEvent.defaultPrevented).toBe(true);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    const escapeEvent = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Escape',
    });

    element.dispatchEvent(escapeEvent);

    expect(escapeEvent.defaultPrevented).toBe(false);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    element.getBoundingClientRect = () => ({
      bottom: 200,
      left: 100,
      right: 200,
      top: 100,
    });
    element.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('scrim=false 保持透明帷幕，多 Dialog 只显示顶层帷幕', async () => {
    const first = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '第一层',
      },
    });
    const second = mount(MatDialog, {
      props: {
        modelValue: true,
        scrim: false,
        title: '第二层',
      },
    });

    await settleRender();

    const elements = [...document.body.querySelectorAll('dialog')];

    expect(elements).toHaveLength(2);
    await second.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);

    expect(document.body.querySelector('dialog')).toBe(elements[0]);
    await first.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);
  });

  it('与 Toolbar 同时存在时 Dialog 仍位于其上方展示', async () => {
    const toolbar = mount(MatToolbar, {
      attachTo: document.body,
    });
    const dialog = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '高于 Toolbar 的 Dialog',
      },
    });

    await settleRender();

    const dialogElement = document.body.querySelector('dialog');

    expect(document.body.querySelector('.mat-toolbar')).not.toBeNull();
    expect(dialogElement).not.toBeNull();
    expect(dialogElement.open).toBe(true);
    await dialog.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);
    toolbar.unmount();
    dialog.unmount();
  });

  it('打开时聚焦首个操作，关闭完成后恢复原焦点', async () => {
    const trigger = document.createElement('button');

    trigger.textContent = '触发器';
    document.body.append(trigger);
    trigger.focus();

    const wrapper = mount(MatDialog, {
      props: {
        modelValue: true,
        title: '焦点测试',
      },
      slots: {
        actions: '<button class="focus-action">确定</button>',
      },
    });

    await settleRender();

    expect(document.activeElement?.textContent).toBe('确定');

    await wrapper.setProps({ modelValue: false });
    await vi.advanceTimersByTimeAsync(200);
    await nextTick();

    expect(document.activeElement).toBe(trigger);
  });

  it('没有可访问名称时给出警告', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});

    mount(MatDialog, {
      props: { modelValue: true },
    });
    await settleRender();

    expect(warning).toHaveBeenCalledWith(
      'MatDialog: 必须通过 title、title Slot、aria-label 或 aria-labelledby 提供可访问名称',
    );
  });
});
