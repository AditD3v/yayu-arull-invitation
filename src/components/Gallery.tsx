import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";

import { wedding } from "../config";

type GalleryProps = {
    id?: string;
    background?: string;
};

export default function Gallery({
    id = "gallery",
    background,
}: GalleryProps) {
    const [selected, setSelected] =
        useState<number | null>(null);

    const dialogRef = useRef<HTMLDialogElement>(null);

    const photos = wedding.gallery;

    const isOpen = selected !== null;

    function nextPhoto() {
        setSelected((current) =>
            current === null
                ? null
                : (current + 1) % photos.length
        );
    }

    function previousPhoto() {
        setSelected((current) =>
            current === null
                ? null
                : (current + photos.length - 1) %
                photos.length
        );
    }

    useEffect(() => {
        if (!isOpen || !photos.length) return;

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (!dialog.open) {
            dialog.showModal();
        }

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "ArrowRight") {
                event.preventDefault();

                setSelected((current) =>
                    current === null
                        ? null
                        : (current + 1) % photos.length
                );
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();

                setSelected((current) =>
                    current === null
                        ? null
                        : (current + photos.length - 1) %
                        photos.length
                );
            }
        }

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow =
                previousOverflow;

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [isOpen, photos.length]);

    if (!photos.length) return null;

    return (
        <section
            id={id}
            className="native-section wedding-gallery-section"
            style={{
                backgroundImage: `
          linear-gradient(#FFF8EB20, #FFF8EB50),
          url("${background || wedding.background}")
        `,
            }}
        >
            <div className="wedding-gallery-content">
                <h2 className="section-title">
                    Our Moments
                </h2>

                <div className="wedding-gallery-grid">
                    {photos.map((photo, index) => (
                        <button
                            key={`${photo}-${index}`}
                            type="button"
                            className="wedding-gallery-item"
                            onClick={() => setSelected(index)}
                            aria-label={`Lihat foto ${index + 1}`}
                        >
                            <img
                                src={photo}
                                alt={`Our Moments ${index + 1}`}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                            />
                        </button>
                    ))}
                </div>
            </div>

            {selected !== null && (
                <dialog
                    ref={dialogRef}
                    className="gallery-lightbox"
                    aria-label="Wedding photo gallery"
                    onCancel={(event) => {
                        event.preventDefault();

                        setSelected(null);
                    }}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelected(null);
                        }
                    }}
                >
                    <button
                        type="button"
                        className="lightbox-close"
                        aria-label="Tutup galeri"
                        onClick={() => setSelected(null)}
                        autoFocus
                    >
                        <X size={25} />
                    </button>

                    <button
                        type="button"
                        className="lightbox-navigation lightbox-prev"
                        onClick={previousPhoto}
                        aria-label="Foto sebelumnya"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <img
                        key={selected}
                        className="lightbox-image"
                        src={photos[selected]}
                        alt={`Our Moments ${selected + 1}`}
                        draggable={false}
                    />

                    <button
                        type="button"
                        className="lightbox-navigation lightbox-next"
                        onClick={nextPhoto}
                        aria-label="Foto berikutnya"
                    >
                        <ChevronRight size={28} />
                    </button>

                    <div className="lightbox-counter">
                        {selected + 1} / {photos.length}
                    </div>
                </dialog>
            )}
        </section>
    );
}