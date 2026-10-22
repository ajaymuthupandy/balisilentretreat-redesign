"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { X } from "lucide-react";

export type VideoModalHandle = { open: () => void };

const VideoModal = forwardRef<VideoModalHandle, { videoId: string; title: string }>(function VideoModal({ videoId, title }, ref) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  useImperativeHandle(ref, () => ({
    open: () => {
      setPlaying(true);
      dialog.current?.showModal();
    },
  }));

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      onClose={() => setPlaying(false)}
      onClick={(e) => e.target === dialog.current && close()}
      aria-label={title}
      className="m-auto w-[min(960px,calc(100vw-32px))] overflow-visible bg-transparent p-0"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close video"
        className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white text-olive"
      >
        <X size={18} />
      </button>
      <div className="aspect-video w-full overflow-hidden rounded-sm bg-black">
        {playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full"
          />
        )}
      </div>
    </dialog>
  );
});

export default VideoModal;
