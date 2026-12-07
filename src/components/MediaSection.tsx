import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";

import {
    MapPin,
    AlertCircle,
} from "lucide-react";

import Countdown from "./Countdown";
import { wedding, type Section } from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
};

export default function MediaSection({
    section,
    enabled,
}: MediaSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    const [shouldLoad, setShouldLoad] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;

        if (!element || !enabled) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);

                    observer.disconnect();
                }
            },
            {
                rootMargin: "600px 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [enabled]);

    useEffect(() => {
        const element = sectionRef.current;
        const video = videoRef.current;

        if (!element || !video || !shouldLoad) {
            return;
        }

        let visible = false;

        function updatePlayback() {
            if (
                visible &&
                enabled &&
                !document.hidden
            ) {
                void video?.play().catch(() => { });
            } else {
                video?.pause();
            }
        }

        if (!("IntersectionObserver" in window)) {
            visible = true;

            updatePlayback();

            return () => video.pause();
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                visible =
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.25;

                if (visible) {
                    element.classList.add("entered");
                }

                updatePlayback();
            },
            {
                threshold: [0, 0.25, 0.6],
            }
        );

        observer.observe(element);

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        return () => {
            observer.disconnect();

            video.pause();

            document.removeEventListener(
                "visibilitychange",
                updatePlayback
            );
        };
    }, [enabled, shouldLoad, failed]);

    const overlayStyle: CSSProperties | undefined =
        section.overlayPosition
            ? {
                left: `${section.overlayPosition.x}%`,
                top: `${section.overlayPosition.y}%`,
                width: `${section.overlayPosition.width}%`,
            }
            : undefined;

    return (
        <section
            ref={sectionRef}
            id={section.id}
            aria-label={section.label}
            className="media-section"
            style={{
                backgroundImage: `url("${section.background || wedding.background
                    }")`,
            }}
        >
            <div className="media-wrapper">
                {!loaded && !failed && (
                    <div className="video-loading">
                        <div className="loading-spinner" />
                    </div>
                )}

                {shouldLoad && !failed && (
                    <video
                        ref={videoRef}
                        src={section.video}
                        className={`media-video ${loaded ? "video-ready" : ""
                            }`}
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        onLoadedData={() => setLoaded(true)}
                        onError={() => setFailed(true)}
                    />
                )}

                {failed && (
                    <div className="video-error">
                        <AlertCircle size={26} />

                        <h2>{section.label}</h2>

                        {section.id === "home" && (
                            <>
                                <h2>{wedding.couple}</h2>

                                <p>{wedding.date}</p>
                            </>
                        )}

                        {section.id === "couple" && (
                            <>
                                <h2>{wedding.bride.name}</h2>

                                <p>{wedding.bride.description}</p>

                                <p>{wedding.bride.parents}</p>

                                <h2>&amp;</h2>

                                <h2>{wedding.groom.name}</h2>

                                <p>{wedding.groom.description}</p>

                                <p>{wedding.groom.parents}</p>
                            </>
                        )}

                        {section.id === "event" && (
                            <>
                                <p>{wedding.event.akad.date}</p>

                                <p>
                                    Akad Nikah: {wedding.event.akad.time}
                                </p>

                                <p>
                                    Resepsi: {wedding.event.reception.time}
                                </p>

                                <Countdown />
                            </>
                        )}

                        {section.id === "location" && (
                            <>
                                <h2>{wedding.event.venue}</h2>

                                <p>{wedding.event.address}</p>

                                <a
                                    className="maps-button"
                                    href={wedding.event.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MapPin size={15} />

                                    {wedding.event.mapsButtonText}
                                </a>
                            </>
                        )}

                        {section.id === "closing" && (
                            <h2>{wedding.couple}</h2>
                        )}

                        <small>
                            Video belum dapat dimuat.
                        </small>

                        <button
                            type="button"
                            className="action"
                            onClick={() => {
                                setLoaded(false);
                                setFailed(false);
                                setShouldLoad(true);
                            }}
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}

                {loaded &&
                    !failed &&
                    section.overlay === "countdown" && (
                        <div
                            className="countdown-overlay"
                            style={overlayStyle}
                        >
                            <p className="countdown-label">
                                Count the Date
                            </p>

                            <Countdown />
                        </div>
                    )}

                {loaded &&
                    !failed &&
                    section.overlay === "maps" && (
                        <a
                            className="maps-button maps-overlay"
                            style={overlayStyle}
                            href={wedding.event.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <MapPin size={15} />

                            {wedding.event.mapsButtonText}
                        </a>
                    )}
            </div>
        </section>
    );
}