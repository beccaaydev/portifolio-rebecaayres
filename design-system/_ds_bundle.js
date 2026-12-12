/* @ds-bundle: {"format":4,"namespace":"RebecaDesignSystem_a9aad4","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Dialog","sourcePath":"components/surfaces/Dialog.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"cda9f01d27eb","components/actions/IconButton.jsx":"d24ab16715f6","components/brand/Icon.jsx":"6df9146f91c2","components/brand/Logo.jsx":"a9875259ce9e","components/feedback/Badge.jsx":"70a90939b40f","components/feedback/Tag.jsx":"817007d90401","components/feedback/Toast.jsx":"e0cf36de7261","components/feedback/Tooltip.jsx":"12e9352f4058","components/forms/Checkbox.jsx":"dc15f00c74e8","components/forms/Input.jsx":"76879a455e83","components/forms/Radio.jsx":"23725fb7ffde","components/forms/Select.jsx":"73672ece18eb","components/forms/Switch.jsx":"bb598267caac","components/forms/Textarea.jsx":"4e435d03af2e","components/navigation/NavBar.jsx":"abb828243124","components/navigation/Tabs.jsx":"2ee6811820fa","components/surfaces/Card.jsx":"263fbf5869a3","components/surfaces/Dialog.jsx":"0f087e13d0f5","ui_kits/portfolio/About.jsx":"1cea3007a6fd","ui_kits/portfolio/Home.jsx":"130f83af5645","ui_kits/portfolio/Projects.jsx":"2f14741e2d69","ui_kits/portfolio/Shell.jsx":"684390be5790","ui_kits/portfolio/data.js":"5585ddadc97e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.RebecaDesignSystem_a9aad4 = window.RebecaDesignSystem_a9aad4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
const V = {
  primary: {
    background: 'var(--cherry)',
    color: 'var(--cream)'
  },
  secondary: {
    background: 'var(--lavender)',
    color: 'var(--obsidian)'
  },
  lime: {
    background: 'var(--lime)',
    color: 'var(--obsidian)'
  },
  outline: {
    background: 'var(--white)',
    color: 'var(--obsidian)'
  },
  dark: {
    background: 'var(--obsidian)',
    color: 'var(--cream)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--obsidian)',
    border: '2px solid transparent',
    boxShadow: 'none'
  }
};
const S = {
  sm: {
    padding: '10px 18px',
    fontSize: 13,
    gap: 6
  },
  md: {
    padding: '14px 24px',
    fontSize: 14,
    gap: 8
  },
  lg: {
    padding: '18px 32px',
    fontSize: 16,
    gap: 10
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  fullWidth = false,
  onDark = false,
  children,
  onClick,
  type = 'button',
  style
}) {
  const [h, setH] = React.useState(false);
  const [a, setA] = React.useState(false);
  const ghost = variant === 'ghost';
  const sh = onDark ? '#D6DC82' : '#262628';
  const off = disabled || ghost ? null : a ? 1 : h ? 5 : 3;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: S[size].gap,
    padding: S[size].padding,
    font: `700 ${S[size].fontSize}px/1 var(--font-body)`,
    letterSpacing: '0.01em',
    borderRadius: 'var(--radius-pill)',
    border: 'var(--border-ink)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : undefined,
    whiteSpace: 'nowrap',
    transition: 'transform var(--duration-fast) var(--ease-spring-pop), box-shadow var(--duration-fast) var(--ease-spring-pop), background var(--duration-fast)',
    boxShadow: off ? `${off}px ${off}px 0 ${sh}` : 'none',
    transform: disabled || ghost ? 'none' : a ? 'translate(2px,2px)' : h ? 'translate(-2px,-2px)' : 'none',
    opacity: disabled ? 0.45 : 1,
    ...V[variant]
  };
  if (ghost && h) base.textDecoration = 'underline';
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: {
      ...base,
      ...style
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setA(false);
    },
    onMouseDown: () => setA(true),
    onMouseUp: () => setA(false)
  }, iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
const V = {
  outline: ['var(--white)', 'var(--obsidian)'],
  primary: ['var(--cherry)', 'var(--cream)'],
  secondary: ['var(--lavender)', 'var(--obsidian)'],
  lime: ['var(--lime)', 'var(--obsidian)'],
  dark: ['var(--obsidian)', 'var(--cream)'],
  bare: ['transparent', 'var(--obsidian)']
};
function IconButton({
  icon,
  label,
  variant = 'outline',
  size = 44,
  shadow = true,
  onClick,
  disabled = false,
  style
}) {
  const [h, setH] = React.useState(false);
  const [a, setA] = React.useState(false);
  const bare = variant === 'bare';
  const sh = shadow && !bare && !disabled;
  const off = a ? 1 : h ? 5 : 3;
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    title: label,
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setA(false);
    },
    onMouseDown: () => setA(true),
    onMouseUp: () => setA(false),
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-pill)',
      border: bare ? '2px solid transparent' : 'var(--border-ink)',
      background: V[variant][0],
      color: V[variant][1],
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      boxShadow: sh ? `${off}px ${off}px 0 #262628` : 'none',
      transform: sh ? a ? 'translate(2px,2px)' : h ? 'translate(-2px,-2px)' : 'none' : bare && h ? 'rotate(45deg)' : 'none',
      transition: 'transform var(--duration-fast) var(--ease-spring-pop), box-shadow var(--duration-fast) var(--ease-spring-pop)',
      ...style
    }
  }, icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/brand/Icon.jsx
try { (() => {
const SRC = 'https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js';
let loading = null;
function loadLucide() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.lucide) return Promise.resolve();
  if (!loading) {
    loading = new Promise(r => {
      const s = document.createElement('script');
      s.src = SRC;
      s.onload = r;
      s.onerror = r;
      document.head.appendChild(s);
    });
  }
  return loading;
}
const pascal = n => n.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  fill = 'none',
  style,
  ...rest
}) {
  const [, force] = React.useState(0);
  React.useEffect(() => {
    if (!window.lucide) loadLucide().then(() => force(x => x + 1));
  }, []);
  const node = typeof window !== 'undefined' && window.lucide && window.lucide.icons ? window.lucide.icons[pascal(name)] : null;
  let children = node ? node[0] === 'svg' ? node[2] : node : [];
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill,
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    style: {
      flexShrink: 0,
      display: 'block',
      ...style
    },
    ...rest
  }, (children || []).map(([tag, attrs], i) => React.createElement(tag, {
    key: i,
    ...attrs
  })));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function Logo({
  src = 'assets/logo.svg',
  height = 40,
  alt = 'Rebeca',
  style
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      height,
      width: 'auto',
      display: 'block',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const V = {
  lime: ['var(--lime)', 'var(--obsidian)'],
  lavender: ['var(--lavender)', 'var(--obsidian)'],
  cherry: ['var(--cherry)', 'var(--cream)'],
  obsidian: ['var(--obsidian)', 'var(--cream)'],
  white: ['var(--white)', 'var(--obsidian)']
};
function Badge({
  tone = 'lime',
  outlined = false,
  floating = false,
  icon,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-1)',
      padding: '6px 12px',
      borderRadius: 'var(--radius-pill)',
      background: V[tone][0],
      color: V[tone][1],
      font: '700 12px/1 var(--font-body)',
      letterSpacing: '0.02em',
      border: outlined || floating ? 'var(--border-ink)' : '2px solid transparent',
      boxShadow: floating ? 'var(--shadow-hard-sm)' : 'none',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
const V = {
  cream: ['var(--cream)', 'var(--obsidian)'],
  white: ['var(--white)', 'var(--obsidian)'],
  lavender: ['var(--lavender)', 'var(--obsidian)'],
  lime: ['var(--lime)', 'var(--obsidian)'],
  obsidian: ['var(--obsidian)', 'var(--cream)']
};
function Tag({
  tone = 'white',
  selected = false,
  onClick,
  onRemove,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const clickable = !!onClick;
  const [bg, fg] = selected ? V.obsidian : V[tone];
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      border: 'var(--border-ink)',
      background: bg,
      color: fg,
      font: 'var(--text-ui-label)',
      cursor: clickable ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
      transform: clickable && h && !selected ? 'translate(-1px,-1px)' : 'none',
      boxShadow: clickable && h && !selected ? '2px 2px 0 #262628' : 'none',
      transition: 'all var(--duration-fast) var(--ease-spring-pop)',
      ...style
    }
  }, children, onRemove && /*#__PURE__*/React.createElement("button", {
    "aria-label": "Remover",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      border: 0,
      background: 'transparent',
      color: 'inherit',
      padding: 0,
      cursor: 'pointer',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const V = {
  default: ['var(--white)', 'var(--obsidian)', 'var(--lime)'],
  success: ['var(--lime)', 'var(--obsidian)', 'var(--obsidian)'],
  error: ['var(--cherry)', 'var(--cream)', 'var(--cream)'],
  info: ['var(--lavender)', 'var(--obsidian)', 'var(--obsidian)']
};
function Toast({
  tone = 'default',
  title,
  message,
  icon,
  onClose,
  style
}) {
  const [bg, fg] = V[tone];
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: '14px 16px',
      background: bg,
      color: fg,
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-hard-sm)',
      maxWidth: 380,
      animation: 'rb-reveal var(--duration-base) var(--ease-spring-pop)',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1,
      display: 'flex'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, title && /*#__PURE__*/React.createElement("b", {
    style: {
      font: '700 14px/1.3 var(--font-body)'
    }
  }, title), message && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 14px/1.4 var(--font-body)',
      opacity: .9
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    "aria-label": "Fechar",
    onClick: onClose,
    style: {
      border: 0,
      background: 'transparent',
      color: 'inherit',
      padding: 2,
      cursor: 'pointer',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  placement = 'top',
  children
}) {
  const [o, setO] = React.useState(false);
  const pos = placement === 'top' ? {
    bottom: 'calc(100% + 10px)',
    left: '50%',
    transform: `translateX(-50%) ${o ? 'scale(1)' : 'scale(.9)'}`
  } : {
    top: 'calc(100% + 10px)',
    left: '50%',
    transform: `translateX(-50%) ${o ? 'scale(1)' : 'scale(.9)'}`
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setO(true),
    onMouseLeave: () => setO(false),
    onFocus: () => setO(true),
    onBlur: () => setO(false)
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      ...pos,
      background: 'var(--obsidian)',
      color: 'var(--cream)',
      font: '500 12px/1.3 var(--font-body)',
      letterSpacing: '0.02em',
      padding: '7px 12px',
      borderRadius: 10,
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      opacity: o ? 1 : 0,
      zIndex: 50,
      transition: 'opacity var(--duration-fast), transform var(--duration-fast) var(--ease-spring-pop)'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  name,
  value,
  style
}) {
  const [c, setC] = React.useState(defaultChecked);
  const on = checked ?? c;
  const toggle = () => {
    if (disabled) return;
    const n = !on;
    setC(n);
    onChange && onChange(n);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    name: name,
    value: value,
    checked: on,
    onChange: toggle,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 8,
      border: 'var(--border-ink)',
      background: on ? 'var(--lime)' : 'var(--white)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: on ? '2px 2px 0 #262628' : 'none',
      transition: 'all var(--duration-fast) var(--ease-spring-pop)',
      flexShrink: 0
    }
  }, on && /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#262628",
    strokeWidth: "3.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const Label = ({
  children,
  htmlFor
}) => children ? /*#__PURE__*/React.createElement("label", {
  htmlFor: htmlFor,
  style: {
    font: 'var(--text-ui-label)',
    color: 'var(--obsidian)'
  }
}, children) : null;
const Hint = ({
  children,
  error
}) => children ? /*#__PURE__*/React.createElement("span", {
  style: {
    font: 'var(--text-caption)',
    color: error ? 'var(--cherry-deep)' : 'var(--color-text-secondary)'
  }
}, children) : null;
function Input({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = 'text',
  hint,
  error,
  disabled = false,
  iconLeft,
  trailing,
  pill = false,
  id,
  style
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    htmlFor: fid
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: disabled ? 'var(--cream-deep)' : 'var(--white)',
      border: `2px solid ${error ? 'var(--cherry)' : 'var(--obsidian)'}`,
      borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-sm)',
      padding: trailing ? '6px 6px 6px 18px' : '14px 16px',
      boxShadow: f ? 'var(--shadow-hard-sm)' : 'none',
      transform: f ? 'translate(-1px,-1px)' : 'none',
      transition: 'box-shadow var(--duration-fast) var(--ease-spring-pop), transform var(--duration-fast) var(--ease-spring-pop)'
    }
  }, iconLeft, /*#__PURE__*/React.createElement("input", {
    id: fid,
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: 'transparent',
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      padding: trailing ? '8px 0' : 0
    }
  }), trailing), /*#__PURE__*/React.createElement(Hint, {
    error: !!error
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  name,
  value,
  style
}) {
  const [c, setC] = React.useState(defaultChecked);
  const on = checked ?? c;
  const toggle = () => {
    if (disabled) return;
    if (on) return;
    const n = true;
    setC(n);
    onChange && onChange(n);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    value: value,
    checked: on,
    onChange: toggle,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      border: 'var(--border-ink)',
      background: on ? 'var(--white)' : 'var(--white)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: on ? '2px 2px 0 #262628' : 'none',
      transition: 'all var(--duration-fast) var(--ease-spring-pop)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: on ? 12 : 0,
      height: on ? 12 : 0,
      borderRadius: '50%',
      background: 'var(--cherry)',
      transition: 'all var(--duration-fast) var(--ease-spring-pop)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const Label = ({
  children,
  htmlFor
}) => children ? /*#__PURE__*/React.createElement("label", {
  htmlFor: htmlFor,
  style: {
    font: 'var(--text-ui-label)',
    color: 'var(--obsidian)'
  }
}, children) : null;
const Hint = ({
  children,
  error
}) => children ? /*#__PURE__*/React.createElement("span", {
  style: {
    font: 'var(--text-caption)',
    color: error ? 'var(--cherry-deep)' : 'var(--color-text-secondary)'
  }
}, children) : null;
function Select({
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  placeholder,
  hint,
  id,
  style
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    htmlFor: fid
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", {
    id: fid,
    value: value,
    defaultValue: defaultValue ?? (placeholder ? '' : undefined),
    onChange: onChange,
    style: {
      appearance: 'none',
      width: '100%',
      background: 'var(--white)',
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-sm)',
      padding: '14px 44px 14px 16px',
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      cursor: 'pointer',
      outline: 0
    }
  }, placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#262628",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: 'absolute',
      right: 16,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }))), /*#__PURE__*/React.createElement(Hint, null, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [c, setC] = React.useState(defaultChecked);
  const on = checked ?? c;
  const t = () => {
    if (disabled) return;
    setC(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": on,
    onClick: t,
    disabled: disabled,
    style: {
      width: 52,
      height: 30,
      borderRadius: 'var(--radius-pill)',
      border: 'var(--border-ink)',
      background: on ? 'var(--lavender)' : 'var(--white)',
      position: 'relative',
      padding: 0,
      cursor: 'inherit',
      transition: 'background var(--duration-fast)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 25 : 3,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: on ? 'var(--obsidian)' : 'var(--white)',
      border: 'var(--border-ink)',
      transition: 'left var(--duration-fast) var(--ease-spring-pop), background var(--duration-fast)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
const Label = ({
  children,
  htmlFor
}) => children ? /*#__PURE__*/React.createElement("label", {
  htmlFor: htmlFor,
  style: {
    font: 'var(--text-ui-label)',
    color: 'var(--obsidian)'
  }
}, children) : null;
const Hint = ({
  children,
  error
}) => children ? /*#__PURE__*/React.createElement("span", {
  style: {
    font: 'var(--text-caption)',
    color: error ? 'var(--cherry-deep)' : 'var(--color-text-secondary)'
  }
}, children) : null;
function Textarea({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  rows = 4,
  hint,
  error,
  id,
  style
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    htmlFor: fid
  }, label), /*#__PURE__*/React.createElement("textarea", {
    id: fid,
    rows: rows,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      resize: 'vertical',
      background: 'var(--white)',
      border: `2px solid ${error ? 'var(--cherry)' : 'var(--obsidian)'}`,
      borderRadius: 'var(--radius-sm)',
      padding: '14px 16px',
      font: 'var(--text-body)',
      color: 'var(--obsidian)',
      outline: 0,
      boxShadow: f ? 'var(--shadow-hard-sm)' : 'none',
      transition: 'box-shadow var(--duration-fast) var(--ease-spring-pop)'
    }
  }), /*#__PURE__*/React.createElement(Hint, {
    error: !!error
  }, error || hint));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavBar({
  logo,
  links = [],
  active,
  onNavigate,
  cta,
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, logo), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: 5,
      background: 'var(--white)',
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-pill)',
      boxShadow: 'var(--shadow-hard-sm)'
    }
  }, links.map(l => {
    const on = l === active;
    return /*#__PURE__*/React.createElement("a", {
      key: l,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNavigate && onNavigate(l);
      },
      style: {
        padding: '10px 18px',
        borderRadius: 'var(--radius-pill)',
        textDecoration: 'none',
        font: 'var(--text-ui-label)',
        fontWeight: on ? 700 : 500,
        color: 'var(--obsidian)',
        background: on ? 'var(--lavender)' : 'transparent',
        border: on ? 'var(--border-ink)' : '2px solid transparent',
        transition: 'background var(--duration-fast)'
      }
    }, l);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, cta));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [v, setV] = React.useState(defaultValue ?? (items[0] && (items[0].value ?? items[0])));
  const cur = value ?? v;
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      background: 'var(--white)',
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-pill)',
      ...style
    }
  }, items.map(it => {
    const val = it.value ?? it;
    const lab = it.label ?? it;
    const on = val === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      role: "tab",
      "aria-selected": on,
      onClick: () => {
        setV(val);
        onChange && onChange(val);
      },
      style: {
        border: on ? 'var(--border-ink)' : '2px solid transparent',
        background: on ? 'var(--lavender)' : 'transparent',
        color: 'var(--obsidian)',
        borderRadius: 'var(--radius-pill)',
        padding: '10px 18px',
        font: 'var(--text-ui-label)',
        fontWeight: on ? 700 : 500,
        cursor: 'pointer',
        transition: 'background var(--duration-fast)'
      }
    }, lab);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
const T = {
  lavender: {
    background: 'var(--lavender)',
    color: 'var(--obsidian)',
    flat: true
  },
  lime: {
    background: 'var(--lime)',
    color: 'var(--obsidian)',
    flat: true
  },
  cherry: {
    background: 'var(--cherry)',
    color: 'var(--cream)',
    flat: true
  },
  obsidian: {
    background: 'var(--obsidian)',
    color: 'var(--cream)',
    flat: true
  },
  white: {
    background: 'var(--white)',
    color: 'var(--obsidian)',
    flat: false
  },
  cream: {
    background: 'var(--cream)',
    color: 'var(--obsidian)',
    flat: false
  }
};
function Card({
  tone = 'white',
  radius = 'md',
  padding = 'var(--space-8)',
  interactive = false,
  onDark = false,
  outlined,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const [a, setA] = React.useState(false);
  const t = T[tone];
  const raised = outlined ?? !t.flat;
  const sc = onDark ? '#D6DC82' : '#262628';
  const off = raised ? interactive ? a ? 1 : h ? 8 : 6 : 6 : 0;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setA(false);
    },
    onMouseDown: () => setA(true),
    onMouseUp: () => setA(false),
    style: {
      background: t.background,
      color: t.color,
      borderRadius: `var(--radius-${radius})`,
      padding,
      position: 'relative',
      border: raised ? 'var(--border-ink)' : '2px solid transparent',
      boxShadow: off ? `${off}px ${off}px 0 ${sc}` : 'none',
      transform: interactive ? a ? 'translate(2px,2px)' : h ? 'translate(-2px,-2px)' : 'none' : 'none',
      cursor: interactive ? 'pointer' : undefined,
      transition: 'transform var(--duration-fast) var(--ease-spring-pop), box-shadow var(--duration-fast) var(--ease-spring-pop)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 520
}) {
  const [show, setShow] = React.useState(open);
  React.useEffect(() => {
    if (open) {
      setShow(true);
    } else {
      const t = setTimeout(() => setShow(false), 180);
      return () => clearTimeout(t);
    }
  }, [open]);
  React.useEffect(() => {
    if (!open) return;
    const k = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!show) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(38,38,40,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      zIndex: 1000,
      opacity: open ? 1 : 0,
      transition: 'opacity var(--duration-fast)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--cream)',
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-hard-md)',
      padding: 'var(--space-8)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      transform: open ? 'none' : 'scale(.95)',
      animation: 'rb-scale-in var(--duration-base) var(--ease-spring-pop)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      letterSpacing: '-0.01em',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Fechar",
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      border: 'var(--border-ink)',
      background: 'var(--white)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#262628",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end',
      marginTop: 8
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Dialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/About.jsx
try { (() => {
function AboutPage({
  go
}) {
  const {
    Button,
    Icon,
    Tag,
    Card
  } = window.RebecaDesignSystem_a9aad4;
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lime)',
      borderRadius: 'var(--radius-lg)',
      padding: 28
    }
  }, /*#__PURE__*/React.createElement(Ph, {
    label: "foto \xB7 Rebeca no est\xFAdio",
    h: 440,
    tone: "var(--cream)"
  }))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 90,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: '-0.025em'
    }
  }, "Oi! Eu sou a Rebeca."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--color-text-secondary)'
    }
  }, "Designer gr\xE1fica apaixonada por cor, tipografia e boas conversas. Acredito que uma marca precisa ser sentida antes de ser explicada \u2014 por isso cada projeto come\xE7a entendendo quem voc\xEA \xE9."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, ['Branding', 'UI/UX', 'Web design', 'Editorial', 'Ilustração'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    tone: "white"
  }, t))), /*#__PURE__*/React.createElement(Button, {
    onClick: () => go('contact'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, "Vamos conversar"))), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h2)',
      letterSpacing: '-0.02em',
      margin: 'var(--space-20) 0 var(--space-12)'
    }
  }, "Como eu trabalho"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 'var(--grid-gutter)'
    }
  }, [['01', 'Conversa', 'Entendo seu público, objetivos e o tom da sua marca.', 'lavender'], ['02', 'Criação', 'Exploro caminhos visuais e refinamos juntos.', 'lime'], ['03', 'Entrega', 'Arquivos organizados e guia de uso da marca.', 'cherry']].map(([n, t, d, tone], i) => /*#__PURE__*/React.createElement(Reveal, {
    key: n,
    delay: i * 90
  }, /*#__PURE__*/React.createElement(Card, {
    tone: tone,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      minHeight: 220
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '800 48px/1 var(--font-heading)',
      letterSpacing: '-0.03em'
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)',
      color: 'inherit'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)'
    }
  }, d))))));
}
function ContactPage() {
  const {
    Button,
    Icon,
    Input,
    Textarea,
    Select,
    Radio,
    Checkbox,
    Dialog,
    Card,
    Toast
  } = window.RebecaDesignSystem_a9aad4;
  const [b, setB] = React.useState('a');
  const [open, setOpen] = React.useState(false);
  const [err, setErr] = React.useState('');
  const [email, setEmail] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (!email.includes('@')) {
      setErr('Informe um e-mail válido');
      return;
    }
    setErr('');
    setOpen(true);
  };
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.3fr)',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Reveal, {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display)',
      letterSpacing: '-0.03em'
    }
  }, "Vamos criar algo ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cherry)'
    }
  }, "marcante"), "?"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--color-text-secondary)'
    }
  }, "Conte um pouco sobre o seu projeto. Respondo em at\xE9 2 dias \xFAteis."), /*#__PURE__*/React.createElement(Card, {
    tone: "obsidian",
    radius: "md",
    padding: "24px",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 12
    }
  }, [['mail', 'ola@rebeca.design'], ['instagram', '@rebeca.design'], ['map-pin', 'São Paulo · remoto']].map(([i, t]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      font: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i,
    size: 20,
    color: "var(--lime)"
  }), t)))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 90
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "white",
    radius: "lg",
    padding: "40px"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nome",
    placeholder: "Seu nome"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "E-mail",
    placeholder: "voce@email.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    error: err
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Servi\xE7o",
    placeholder: "Escolha\u2026",
    options: ['Branding', 'UI/UX', 'Web design', 'Editorial'],
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-ui-label)'
    }
  }, "Investimento"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "b",
    label: "At\xE9 R$ 5 mil",
    checked: b === 'a',
    onChange: () => setB('a')
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "b",
    label: "R$ 5\u201315 mil",
    checked: b === 'b',
    onChange: () => setB('b')
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "b",
    label: "Acima de R$ 15 mil",
    checked: b === 'c',
    onChange: () => setB('c')
  }))), /*#__PURE__*/React.createElement(Textarea, {
    label: "Sobre o projeto",
    placeholder: "Conte o que voc\xEA precisa\u2026",
    rows: 4,
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Quero receber a newsletter",
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    fullWidth: true,
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "send",
      size: 18
    })
  }, "Enviar mensagem")))))), /*#__PURE__*/React.createElement(Dialog, {
    open: open,
    onClose: () => setOpen(false),
    title: "Mensagem enviada!",
    footer: /*#__PURE__*/React.createElement(Button, {
      onClick: () => setOpen(false)
    }, "Fechar")
  }, "Obrigada pelo contato \u2014 respondo em at\xE9 2 dias \xFAteis. Enquanto isso, que tal dar uma olhada nos projetos?"));
}
Object.assign(window, {
  AboutPage,
  ContactPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Home.jsx
try { (() => {
function HomePage({
  go,
  openProject
}) {
  const {
    Button,
    Icon,
    Card,
    Badge,
    Tag,
    IconButton,
    Input
  } = window.RebecaDesignSystem_a9aad4;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "white",
    floating: true,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "sparkle",
      size: 12,
      fill: "currentColor"
    })
  }, "Dispon\xEDvel para novos projetos"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display)',
      letterSpacing: '-0.03em'
    }
  }, "Design com cor, ", /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--lime)',
      borderRadius: 14,
      padding: '0 10px',
      boxDecorationBreak: 'clone'
    }
  }, "forma"), " e personalidade."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--color-text-secondary)',
      maxWidth: 480
    }
  }, "Sou a Rebeca, designer gr\xE1fica. Crio marcas, interfaces e sites para neg\xF3cios aut\xEAnticos que querem ser lembrados."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: () => go('projects'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 20
    })
  }, "Ver projetos"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "outline",
    onClick: () => go('contact')
  }, "Vamos conversar")))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 90,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lavender)',
      borderRadius: 'var(--radius-lg)',
      padding: 32,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Ph, {
    label: "foto \xB7 retrato da Rebeca",
    h: 380,
    tone: "var(--white)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -22,
      right: -18
    }
  }, /*#__PURE__*/React.createElement(Spin, null, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkle",
    size: 72,
    color: "var(--obsidian)",
    fill: "var(--cherry)",
    strokeWidth: 1.5
  }))), /*#__PURE__*/React.createElement(Card, {
    tone: "white",
    padding: "14px 18px",
    radius: "sm",
    style: {
      position: 'absolute',
      left: -28,
      bottom: 40,
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      boxShadow: 'var(--shadow-hard-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'var(--lime)',
      border: 'var(--border-ink)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pen-tool",
    size: 18
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: {
      font: '700 14px/1.2 var(--font-body)'
    }
  }, "+40 marcas"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--color-text-secondary)'
    }
  }, "criadas desde 2019")))))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 180
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56,
      background: 'var(--white)',
      border: 'var(--border-ink)',
      borderRadius: 'var(--radius-pill)',
      boxShadow: 'var(--shadow-hard-md)',
      padding: '18px 36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-ui-label)',
      color: 'var(--color-text-secondary)',
      lineHeight: 1.3
    }
  }, "J\xE1 trabalhei", /*#__PURE__*/React.createElement("br", null), "com"), ['Florescer', 'Pulso', 'Ateliê Norte', 'Brisa', 'Lumi'].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      font: '800 20px/1 var(--font-heading)',
      letterSpacing: '-0.02em',
      opacity: .85
    }
  }, c))))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 'var(--space-12)',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: '-0.025em'
    }
  }, "O que eu fa\xE7o")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 90
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--color-text-secondary)',
      maxWidth: 360
    }
  }, "Do primeiro rascunho ao sistema completo, sempre com respiro e cor."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
      gap: 'var(--grid-gutter)'
    }
  }, SERVICES.map((s, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: s.title,
    delay: i * 90
  }, /*#__PURE__*/React.createElement(Card, {
    tone: s.tone,
    style: {
      minHeight: 280,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h2)',
      letterSpacing: '-0.02em',
      color: 'inherit'
    }
  }, s.title), /*#__PURE__*/React.createElement(IconButton, {
    label: "Ver",
    variant: "bare",
    shadow: false,
    size: 40,
    style: {
      color: 'inherit',
      border: `2px solid currentColor`
    },
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-up-right",
      size: 20
    }),
    onClick: () => go('projects')
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      maxWidth: 260
    }
  }, s.text), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Spin, null, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 64,
    color: s.tone === 'cherry' ? 'var(--cream)' : 'var(--obsidian)',
    fill: s.tone === 'cherry' ? 'var(--lavender)' : s.tone === 'lime' ? 'var(--cherry)' : 'var(--cream)',
    strokeWidth: 1.5
  })))))))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lime)',
      borderRadius: 'var(--radius-lg)',
      padding: '48px 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      textAlign: 'center'
    }
  }, [['40+', 'Marcas criadas'], ['98%', 'Clientes satisfeitos'], ['7 anos', 'De estrada']].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkle",
    size: 28,
    fill: "var(--obsidian)"
  }), /*#__PURE__*/React.createElement("b", {
    style: {
      font: 'var(--text-display)',
      letterSpacing: '-0.03em'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-ui-label)'
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--obsidian)',
      color: 'var(--cream)',
      padding: 'var(--section-pad-y) 0'
    }
  }, /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Reveal, {
    style: {
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      marginBottom: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: '-0.025em',
      color: 'var(--cream)'
    }
  }, "Projetos em destaque"), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--lime)',
      color: 'var(--obsidian)',
      font: '600 18px/1 var(--font-heading)',
      padding: '8px 16px',
      borderRadius: 8
    }
  }, "Marcas que sa\xEDram do papel")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: 32
    }
  }, PROJECTS.slice(0, 2).map((p, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: p.id,
    scale: true,
    delay: i * 90
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "cream",
    onDark: true,
    interactive: true,
    padding: "16px",
    onClick: () => openProject(p.id)
  }, /*#__PURE__*/React.createElement(Ph, {
    label: `capa · ${p.title}`,
    tone: p.tone,
    h: 300,
    radius: "var(--radius-sm)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '18px 8px 6px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)'
    }
  }, p.title), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--color-text-secondary)'
    }
  }, p.cat, " \xB7 ", p.year)), /*#__PURE__*/React.createElement(IconButton, {
    label: "Abrir",
    variant: "lime",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-up-right",
      size: 20
    })
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "lime",
    onDark: true,
    onClick: () => go('projects')
  }, "Ver todos os projetos")))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      padding: 'var(--section-pad-y) var(--grid-margin)'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lavender)',
      borderRadius: 'var(--radius-lg)',
      padding: 40,
      display: 'grid',
      gridTemplateColumns: '280px minmax(0,1fr)',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ph, {
    label: "ilustra\xE7\xE3o \xB7 bastidores",
    h: 260,
    tone: "var(--cream)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h2)',
      letterSpacing: '-0.02em'
    }
  }, "Receba bastidores, processos e dicas de design direto no seu e-mail."), sent ? /*#__PURE__*/React.createElement(Badge, {
    tone: "obsidian",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14
    })
  }, "Inscri\xE7\xE3o confirmada \u2014 at\xE9 breve!") : /*#__PURE__*/React.createElement(Input, {
    pill: true,
    placeholder: "Seu melhor e-mail",
    style: {
      maxWidth: 440
    },
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 18,
      color: "var(--obsidian-soft)"
    }),
    trailing: /*#__PURE__*/React.createElement(IconButton, {
      label: "Assinar",
      variant: "primary",
      size: 44,
      shadow: false,
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-right",
        size: 18
      }),
      onClick: () => setSent(true)
    })
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)'
    }
  }, "Uma vez por m\xEAs. Sem spam, prometo."))))));
}
window.HomePage = HomePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Projects.jsx
try { (() => {
function ProjectsPage({
  openProject
}) {
  const {
    Tabs,
    Card,
    Icon,
    IconButton,
    Tag
  } = window.RebecaDesignSystem_a9aad4;
  const [f, setF] = React.useState('Todos');
  const list = PROJECTS.filter(p => f === 'Todos' || p.cat === f);
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement(Reveal, {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 24,
      flexWrap: 'wrap',
      marginBottom: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: '-0.025em'
    }
  }, "Projetos selecionados"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--color-text-secondary)'
    }
  }, "Uma sele\xE7\xE3o de trabalhos entre 2024 e 2026.")), /*#__PURE__*/React.createElement(Tabs, {
    items: ['Todos', 'Branding', 'UI/UX', 'Web design', 'Editorial'],
    value: f,
    onChange: setF
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 'var(--grid-gutter)'
    }
  }, list.map((p, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: p.id + f,
    delay: i * 90
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "white",
    interactive: true,
    padding: "12px",
    onClick: () => openProject(p.id)
  }, /*#__PURE__*/React.createElement(Ph, {
    label: `capa · ${p.title}`,
    tone: p.tone,
    h: 220,
    radius: "var(--radius-sm)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 8px 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-h3)'
    }
  }, p.title), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "cream"
  }, p.cat), /*#__PURE__*/React.createElement(Tag, {
    tone: "cream"
  }, p.year))))))));
}
function ProjectPage({
  id,
  go,
  openProject
}) {
  const {
    Button,
    Icon,
    Tag,
    Badge,
    Card
  } = window.RebecaDesignSystem_a9aad4;
  const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 40,
      paddingBottom: 'var(--space-20)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    }),
    onClick: () => go('projects'),
    style: {
      paddingLeft: 0
    }
  }, "Todos os projetos"), /*#__PURE__*/React.createElement(Reveal, {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'end',
      margin: '24px 0 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "cherry"
  }, p.cat), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display)',
      letterSpacing: '-0.03em'
    }
  }, p.title)), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--color-text-secondary)'
    }
  }, p.summary)), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Ph, {
    label: `hero · ${p.title}`,
    tone: p.tone,
    h: 460,
    radius: "var(--radius-lg)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: 'var(--grid-gutter)',
      margin: '40px 0'
    }
  }, [['Cliente', p.title], ['Ano', p.year], ['Área', p.cat], ['Entregas', p.tags.join(', ')]].map(([k, v], i) => /*#__PURE__*/React.createElement(Reveal, {
    key: k,
    delay: i * 90
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: 'var(--border-ink)',
      paddingTop: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--color-text-secondary)'
    }
  }, k), /*#__PURE__*/React.createElement("b", {
    style: {
      font: '600 16px/1.4 var(--font-heading)'
    }
  }, v))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: 'var(--grid-gutter)'
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Ph, {
    label: "detalhe \xB7 aplica\xE7\xE3o 1",
    tone: "var(--cream-deep)",
    h: 320
  })), /*#__PURE__*/React.createElement(Reveal, {
    delay: 90
  }, /*#__PURE__*/React.createElement(Ph, {
    label: "detalhe \xB7 aplica\xE7\xE3o 2",
    tone: "var(--lime)",
    h: 320
  }))), /*#__PURE__*/React.createElement(Reveal, {
    style: {
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "lavender",
    radius: "lg",
    padding: "40px",
    interactive: true,
    outlined: true,
    onClick: () => openProject(next.id),
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)'
    }
  }, "Pr\xF3ximo projeto"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h2)',
      letterSpacing: '-0.02em'
    }
  }, next.title)), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 36
  }))));
}
Object.assign(window, {
  ProjectsPage,
  ProjectPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Projects.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Shell.jsx
try { (() => {
// Shared UI-kit pieces: placeholder image, reveal, section shell, header, footer
const DS = window.RebecaDesignSystem_a9aad4;
const {
  Button,
  IconButton,
  Icon,
  Logo,
  NavBar,
  Badge
} = DS;
function Ph({
  label,
  tone = 'var(--cream-deep)',
  radius = 'var(--radius-md)',
  h = 240,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: h,
      borderRadius: radius,
      background: `repeating-linear-gradient(135deg, ${tone} 0 14px, rgba(38,38,40,.06) 14px 15px)`,
      border: 'var(--border-ink)',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 14,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 11px/1 ui-monospace, monospace',
      background: 'var(--white)',
      border: 'var(--border-ink)',
      borderRadius: 999,
      padding: '6px 10px',
      color: 'var(--obsidian)'
    }
  }, label));
}
function Reveal({
  children,
  delay = 0,
  scale = false,
  style
}) {
  const ref = React.useRef(null);
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, {
      threshold: 0.12
    });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      opacity: on ? 1 : 0,
      transform: on ? 'none' : scale ? 'scale(.95)' : 'translateY(28px)',
      transition: `opacity var(--duration-base) var(--ease-out-smooth) ${delay}ms, transform var(--duration-base) var(--ease-out-smooth) ${delay}ms`,
      ...style
    }
  }, children);
}
function Spin({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      animation: 'rb-spin 20s linear infinite',
      ...style
    }
  }, children);
}
const Wrap = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: '0 var(--grid-margin)',
    ...style
  }
}, children);
function SiteHeader({
  page,
  go
}) {
  const map = {
    'Início': 'home',
    'Projetos': 'projects',
    'Sobre': 'about',
    'Contato': 'contact'
  };
  const active = Object.keys(map).find(k => map[k] === page) || (page === 'project' ? 'Projetos' : '');
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 24,
      paddingBottom: 8,
      position: 'sticky',
      top: 0,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    logo: /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        go('home');
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      src: "../../assets/logo.svg",
      height: 44
    })),
    links: Object.keys(map),
    active: active,
    onNavigate: l => go(map[l]),
    cta: /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm",
      onClick: () => go('contact')
    }, "Vamos conversar")
  }));
}
function SiteFooter({
  go
}) {
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--obsidian)',
      color: 'var(--cream)',
      borderRadius: 'var(--radius-lg)',
      padding: '56px 48px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 32,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-h1)',
      letterSpacing: '-0.025em',
      color: 'var(--cream)',
      maxWidth: 560
    }
  }, "Tem um projeto em mente? ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--lime)'
    }
  }, "Vamos criar junto.")), /*#__PURE__*/React.createElement(Button, {
    variant: "lime",
    size: "lg",
    onDark: true,
    onClick: () => go('contact'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-up-right",
      size: 20
    })
  }, "Come\xE7ar um projeto")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      background: 'rgba(255,246,238,.15)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap',
      font: 'var(--text-ui-label)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .8
    }
  }, "\xA9 2026 Rebeca \xB7 Design gr\xE1fico & digital"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['instagram', 'linkedin', 'dribbble', 'mail'].map(n => /*#__PURE__*/React.createElement(IconButton, {
    key: n,
    label: n,
    variant: "dark",
    shadow: false,
    size: 40,
    style: {
      border: '2px solid var(--cream)'
    },
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: n,
      size: 18
    })
  }))))));
}
Object.assign(window, {
  Ph,
  Reveal,
  Spin,
  Wrap,
  SiteHeader,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/data.js
try { (() => {
window.PROJECTS = [{
  id: 'florescer',
  title: 'Florescer Café',
  cat: 'Branding',
  year: '2026',
  tone: 'var(--lavender)',
  summary: 'Identidade visual completa para uma cafeteria de bairro: logotipo, paleta, embalagens e sinalização.',
  tags: ['Logo', 'Embalagem', 'Sinalização']
}, {
  id: 'pulso',
  title: 'Pulso App',
  cat: 'UI/UX',
  year: '2026',
  tone: 'var(--lime)',
  summary: 'Aplicativo de agendamento de aulas com fluxo de reserva em três toques.',
  tags: ['Mobile', 'Design system', 'Protótipo']
}, {
  id: 'atelie',
  title: 'Ateliê Norte',
  cat: 'Web design',
  year: '2025',
  tone: 'var(--cherry)',
  summary: 'Site institucional e loja para um ateliê de cerâmica autoral.',
  tags: ['Site', 'E-commerce']
}, {
  id: 'revista',
  title: 'Revista Brisa',
  cat: 'Editorial',
  year: '2025',
  tone: 'var(--cream-deep)',
  summary: 'Projeto gráfico de revista trimestral com grid modular e capas ilustradas.',
  tags: ['Editorial', 'Grid', 'Capa']
}, {
  id: 'lumi',
  title: 'Lumi Skincare',
  cat: 'Branding',
  year: '2025',
  tone: 'var(--lime)',
  summary: 'Rebranding com foco em embalagens recicláveis e tom de voz leve.',
  tags: ['Rebranding', 'Embalagem']
}, {
  id: 'trilha',
  title: 'Trilha Festival',
  cat: 'Web design',
  year: '2024',
  tone: 'var(--lavender)',
  summary: 'Landing page e peças de campanha para festival de música independente.',
  tags: ['Landing page', 'Campanha']
}];
window.SERVICES = [{
  title: 'Branding',
  text: 'Logos, paletas e sistemas visuais que contam quem você é.',
  tone: 'lavender',
  icon: 'sparkle'
}, {
  title: 'UI/UX Design',
  text: 'Interfaces claras, táteis e fáceis de usar.',
  tone: 'lime',
  icon: 'flower'
}, {
  title: 'Web Design',
  text: 'Sites e landing pages pensados para converter.',
  tone: 'cherry',
  icon: 'star'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

})();
