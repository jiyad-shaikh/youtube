"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { createMyChannel, useMyChannel, USER } from "@/lib/channels";

type RequireChannel = (onReady?: () => void) => void;

const ChannelGateContext = createContext<RequireChannel>(() => {});

/**
 * Returns `requireChannel(onReady)`: runs `onReady` right away if the user has a
 * channel, otherwise opens the "Create channel" dialog and runs it after creation.
 */
export const useRequireChannel = () => useContext(ChannelGateContext);

export function ChannelProvider({ children }: { children: React.ReactNode }) {
  const myChannel = useMyChannel();
  const [open, setOpen] = useState(false);
  const pending = useRef<(() => void) | undefined>(undefined);

  const requireChannel = useCallback<RequireChannel>(
    (onReady) => {
      if (myChannel) {
        onReady?.();
        return;
      }
      pending.current = onReady;
      setOpen(true);
    },
    [myChannel]
  );

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) pending.current = undefined;
  };

  const handleCreated = () => {
    const callback = pending.current;
    pending.current = undefined;
    setOpen(false);
    callback?.();
  };

  return (
    <ChannelGateContext.Provider value={requireChannel}>
      {children}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md">
          <CreateChannelForm onCreated={handleCreated} onCancel={() => handleOpenChange(false)} />
        </DialogContent>
      </Dialog>
    </ChannelGateContext.Provider>
  );
}

const HANDLE_PATTERN = /^[a-z0-9._-]{3,30}$/;

const toHandle = (value: string) => value.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 30);

function CreateChannelForm({ onCreated, onCancel }: { onCreated: () => void; onCancel: () => void }) {
  const [name, setName] = useState(USER.name);
  const [handle, setHandle] = useState(toHandle(USER.name));
  const [handleEdited, setHandleEdited] = useState(false);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{ name?: string; handle?: string }>({});

  const handleNameChange = (value: string) => {
    setName(value);
    if (!handleEdited) setHandle(toHandle(value));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const nextErrors: typeof errors = {};
    if (!trimmedName) nextErrors.name = "Enter a channel name.";
    if (!HANDLE_PATTERN.test(handle)) {
      nextErrors.handle = "Use 3–30 letters, numbers, dots, dashes or underscores.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    createMyChannel({ name: trimmedName, handle: `@${handle}`, description: description.trim() });
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <DialogHeader>
        <DialogTitle className="text-lg">Create your channel</DialogTitle>
        <DialogDescription>
          You need a channel to subscribe and to upload videos. You can change these details later.
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-1.5">
        <label htmlFor="channel-name" className="text-sm font-medium">
          Channel name
        </label>
        <Input
          id="channel-name"
          value={name}
          maxLength={50}
          autoFocus
          aria-invalid={!!errors.name}
          onChange={(event) => handleNameChange(event.target.value)}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="channel-handle" className="text-sm font-medium">
          Handle
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            @
          </span>
          <Input
            id="channel-handle"
            value={handle}
            className="pl-6"
            aria-invalid={!!errors.handle}
            onChange={(event) => {
              setHandleEdited(true);
              setHandle(toHandle(event.target.value));
            }}
          />
        </div>
        {errors.handle && <p className="text-xs text-destructive">{errors.handle}</p>}
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="channel-description" className="text-sm font-medium">
          Description <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="channel-description"
          value={description}
          maxLength={300}
          rows={3}
          placeholder="Tell viewers about your channel"
          onChange={(event) => setDescription(event.target.value)}
          className="w-full resize-none rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Create channel</Button>
      </DialogFooter>
    </form>
  );
}
