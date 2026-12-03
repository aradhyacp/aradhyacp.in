"use client";

import { useDirection } from "@base-ui/react/direction-provider";
import {
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandList,
  CommandOption,
  Command as CommandRoot,
  useCommand,
} from "@kmenu/react";
import { IconChevronRight } from "@tabler/icons-react";
import type { CommandOption as CommandOptionType, FilterFunction } from "kmenu";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { search } from "@/lib/command-filter";
import { lockScroll } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

export interface CommandMenuAction extends Omit<CommandOptionType, "children"> {
  badge?: string;
  children?: CommandMenuAction[];

  crumb?: string;

  hidden?: boolean;

  hint?: string;
  icon?: ReactNode;
  shortcut?: string[];
}

const asAction = (
  option: CommandOptionType<CommandMenuAction>
): CommandMenuAction => option as CommandMenuAction;

const filterActions: FilterFunction<CommandMenuAction> = (options, query) => {
  const visible = query.trim()
    ? options
    : options.filter((option) => !asAction(option).hidden);
  return search(visible, query);
};

function replay(element: HTMLElement | null | undefined, className: string) {
  if (!element) {
    return;
  }
  element.classList.remove(className);
  // Reading layout forces a reflow so the animation restarts.
  element.getBoundingClientRect();
  element.classList.add(className);
}

function OptionTrailing({ action }: { action: CommandMenuAction }) {
  if (action.children) {
    return <IconChevronRight className="command-option-more" />;
  }
  if (action.shortcut) {
    return (
      <span className="command-option-shortcut">
        {action.shortcut.map((key) => (
          <kbd className="command-shortcut-key" key={key}>
            {key}
          </kbd>
        ))}
      </span>
    );
  }
  if (action.hint) {
    return <span className="command-option-hint">{action.hint}</span>;
  }
  return null;
}

function CommandOptions() {
  const { command, state } = useCommand<CommandMenuAction>();

  const position = `${String(state.currentLevel)}:${state.breadcrumbs.map((crumb) => crumb.id).join(">")}`;
  const lastPosition = useRef(position);

  const query = state.input;
  const topId = state.filtered[0]?.id;
  useEffect(() => {
    if (topId) {
      command?.setActiveById(topId);
    }
  }, [command, query, topId]);

  useEffect(() => {
    if (lastPosition.current === position) {
      return;
    }
    lastPosition.current = position;

    const list = document.querySelector<HTMLElement>(".command-list");
    replay(list, "cmd-level-enter");
    replay(list?.closest<HTMLElement>(".command-dialog"), "cmd-level-shift");
  }, [position]);

  const filtered = state.filtered.map(asAction);
  const groups = [...new Set(filtered.map((action) => action.group))].filter(
    (group) => group !== undefined
  );
  const ungrouped = filtered.filter((action) => !action.group);

  const renderOption = (action: CommandMenuAction) => (
    <CommandOption
      className="command-option"
      disabled={action.disabled}
      key={action.id ?? action.label}
      value={action}
    >
      <span className="command-option-content">
        {action.icon ? (
          <span className="command-option-icon">{action.icon}</span>
        ) : null}
        <span className="command-option-label">{action.label}</span>
      </span>
      {action.badge ? (
        <span className="command-option-badge">{action.badge}</span>
      ) : null}
      <OptionTrailing action={action} />
    </CommandOption>
  );

  if (state.currentLevel > 0) {
    return <>{filtered.map(renderOption)}</>;
  }

  return (
    <>
      {ungrouped.map(renderOption)}
      {groups.map((group) => (
        <CommandGroup
          heading={<div className="command-group-heading">{group}</div>}
          key={group}
        >
          {filtered
            .filter((action) => action.group === group)
            .map(renderOption)}
        </CommandGroup>
      ))}
    </>
  );
}

function Breadcrumbs({
  options,
  scope,
  onLeaveScope,
}: {
  options: CommandMenuAction[];
  scope?: string;

  onLeaveScope: () => void;
}) {
  const { command, state } = useCommand<CommandMenuAction>();
  const reduced = useReducedMotion();
  const direction = useDirection();

  const labels = new Map<string, string>();
  const walk = (actions: CommandMenuAction[]) => {
    for (const action of actions) {
      if (action.id) {
        labels.set(action.id, action.crumb ?? action.label);
      }
      if (action.children) {
        walk(action.children);
      }
    }
  };
  walk(options);

  const behind = direction === "rtl" ? 8 : -8;
  const hidden = reduced
    ? { opacity: 0 }
    : { filter: "blur(4px)", opacity: 0, x: behind };

  const depthNow = state.breadcrumbs.length;
  const backTo = useCallback(
    (depth: number) => {
      for (let left = depthNow; left > depth; left -= 1) {
        if (!command?.goBack()) {
          break;
        }
      }
    },
    [command, depthNow]
  );

  const here = state.breadcrumbs.length;

  const goHome = useCallback(() => {
    backTo(0);
    onLeaveScope();
  }, [backTo, onLeaveScope]);
  const goToScopeRoot = useCallback(() => {
    backTo(0);
  }, [backTo]);
  const goToCrumb = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      backTo(Number(event.currentTarget.dataset.depth));
    },
    [backTo]
  );

  let scopeCrumb: ReactNode = null;
  if (scope) {
    scopeCrumb =
      here === 0 ? (
        <span>{scope}</span>
      ) : (
        <button onClick={goToScopeRoot} type="button">
          {scope}
        </button>
      );
  }

  return (
    <div className="command-breadcrumbs">
      {here === 0 && !scope ? (
        <span>Home</span>
      ) : (
        <button onClick={goHome} type="button">
          Home
        </button>
      )}
      {scopeCrumb}
      <AnimatePresence initial={false}>
        {state.breadcrumbs.map(({ id, label }, index) =>
          index === here - 1 ? (
            <motion.span
              animate={{ filter: "blur(0px)", opacity: 1, x: 0 }}
              exit={{
                ...hidden,
                transition: { duration: 0.13, ease: [0.23, 1, 0.32, 1] },
              }}
              initial={hidden}
              key={id}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              {labels.get(id) ?? label}
            </motion.span>
          ) : (
            <motion.button
              animate={{ filter: "blur(0px)", opacity: 1, x: 0 }}
              data-depth={index + 1}
              exit={{
                ...hidden,
                transition: { duration: 0.13, ease: [0.23, 1, 0.32, 1] },
              }}
              initial={hidden}
              key={id}
              onClick={goToCrumb}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              type="button"
            >
              {labels.get(id) ?? label}
            </motion.button>
          )
        )}
      </AnimatePresence>
    </div>
  );
}

function ScopeBackspace({ onLeaveScope }: { onLeaveScope: () => void }) {
  const { state } = useCommand<CommandMenuAction>();
  const depth = state.breadcrumbs.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Backspace" || depth > 0) {
        return;
      }
      const { target } = event;
      if (target instanceof HTMLInputElement && target.value !== "") {
        return;
      }
      event.preventDefault();
      onLeaveScope();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [depth, onLeaveScope]);

  return null;
}

const OPEN_EVENT = "kobra:open-command-menu";

/** The menu owns its open state; kmenu's own toggling is ignored. */
const ignoreOpenChange = () => undefined;

export function openCommandMenu(scope?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { scope } }));
}

declare global {
  interface WindowEventMap {
    [OPEN_EVENT]: CustomEvent<{ scope?: string }>;
  }
}

const OPEN_OVERLAY =
  ':is([role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"]):is([data-open],[data-state="open"])';

export function CommandMenu({
  actions,
  scopes,
  placeholder = "Type a command or search…",
  open: openProp,
  onOpenChange,
  shortcut = openProp === undefined,
}: {
  actions: CommandMenuAction[];

  scopes?: Record<
    string,
    { actions: CommandMenuAction[]; placeholder: string; crumb?: string }
  >;
  placeholder?: string;

  open?: boolean;
  onOpenChange?: (open: boolean) => void;

  shortcut?: boolean;
}) {
  const [ownOpen, setOwnOpen] = useState(false);
  const open = openProp ?? ownOpen;
  const setOpen = useCallback(
    (next: boolean) => {
      setOwnOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange]
  );
  const [scope, setScope] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [ready, setReady] = useState(false);
  const [sized, setSized] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const sizer = sizerRef.current;
    if (!(open && dialog && sizer)) {
      setSized(false);
      return;
    }

    const style = getComputedStyle(dialog);

    const chrome =
      Number.parseFloat(style.borderTopWidth) +
      Number.parseFloat(style.borderBottomWidth);

    let measured = false;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry?.borderBoxSize?.[0];
      if (!box) {
        return;
      }

      dialog.style.height = `${box.blockSize + chrome}px`;

      if (measured) {
        return;
      }
      measured = true;
      requestAnimationFrame(() => setSized(true));
    });

    observer.observe(sizer);
    return () => {
      observer.disconnect();
      dialog.style.removeProperty("height");
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      return lockScroll();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      setReady(false);
      return;
    }

    const timeout = window.setTimeout(() => setReady(true), 180);
    return () => window.clearTimeout(timeout);
  }, [open]);

  const leaveScope = useCallback(() => {
    setScope(null);
  }, []);

  const handleClose = useCallback(() => {
    if (isClosing) {
      return;
    }

    setIsClosing(true);
    overlayRef.current?.classList.add("closing");
    dialogRef.current?.classList.add("closing");

    window.setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
      overlayRef.current?.classList.remove("closing");
      dialogRef.current?.classList.remove("closing");
    }, 180);
  }, [isClosing, setOpen]);

  const openMenu = useCallback(
    (next: string | null = null) => {
      setScope(next);

      const overlay = document.querySelector(OPEN_OVERLAY);
      if (!overlay) {
        setOpen(true);
        return;
      }

      document.dispatchEvent(
        new KeyboardEvent("keydown", { bubbles: true, key: "Escape" })
      );

      const start = performance.now();
      const openWhenGone = () => {
        if (!overlay.isConnected || performance.now() - start > 500) {
          setOpen(true);
        } else {
          requestAnimationFrame(openWhenGone);
        }
      };
      requestAnimationFrame(openWhenGone);
    },
    [setOpen]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        shortcut &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openMenu();
        }
      } else if (event.key === "Escape" && open && !isClosing) {
        event.preventDefault();
        handleClose();
      }
    };

    const onOpen = (event: WindowEventMap[typeof OPEN_EVENT]) =>
      openMenu(event.detail?.scope ?? null);

    window.addEventListener("keydown", onKeyDown);
    if (shortcut) {
      window.addEventListener(OPEN_EVENT, onOpen);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [handleClose, isClosing, open, openMenu, setOpen, shortcut]);

  const handleBackdropClick = useCallback(() => {
    if (!isClosing) {
      handleClose();
    }
  }, [handleClose, isClosing]);

  if (!open) {
    return null;
  }

  const scoped = scope ? scopes?.[scope] : undefined;
  const options = scoped?.actions ?? actions;

  return createPortal(
    <div
      aria-modal="true"
      className="command-overlay"
      ref={overlayRef}
      role="dialog"
    >
      <button
        aria-label="Close command menu"
        className="command-backdrop"
        onClick={handleBackdropClick}
        type="button"
      />

      <div
        className={cn(
          "command-dialog",
          ready && "cmd-ready",
          sized && "cmd-sized"
        )}
        ref={dialogRef}
      >
        <div ref={sizerRef}>
          <CommandRoot
            className="command-root"
            filter={filterActions}
            onOpenChange={ignoreOpenChange}
            onSelect={handleClose}
            open={open}
            options={options}
          >
            <ScopeBackspace onLeaveScope={leaveScope} />

            <div className="command-header">
              <CommandInput
                className="command-input"
                placeholder={scoped?.placeholder ?? placeholder}
              />
              <button onClick={handleClose} type="button">
                Esc
              </button>
            </div>
            <Breadcrumbs
              onLeaveScope={leaveScope}
              options={options}
              scope={scoped?.crumb}
            />
            <CommandList
              className="command-list"
              data-lenis-prevent
              indicatorOffsetY={-8}
            >
              <CommandEmpty className="command-empty">
                No results found.
              </CommandEmpty>
              <CommandOptions />
            </CommandList>
          </CommandRoot>
        </div>
      </div>
    </div>,
    document.body
  );
}
