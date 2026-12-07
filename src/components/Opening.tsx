import { useRef, useState } from "react";
import { MailOpen } from "lucide-react";
import { wedding } from "../config";

type OpeningProps = {
    guest: string;
    onOpen: () => void;
};

export default function Opening({
    guest,
    onOpen,
}: OpeningProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    const [failed, setFailed] = useState(false);

    function handleOpen() {
        videoRef.current?.pause();

        onOpen();
    }

    return (
        <div className="opening">
            <div className="opening-media">
                {!failed ? (
                    <video
                        ref={videoRef}
                        src={wedding.opening.video}
                        className="opening-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        onError={() => setFailed(true)}
                    />
                ) : (
                    <div className="opening-fallback">
                        <p>The Wedding of</p>

                        <img
                            src={wedding.cover}
                            alt={wedding.couple}
                            className="opening-fallback-image"
                        />

                        <h2>{wedding.couple}</h2>

                        <p>{wedding.date}</p>
                    </div>
                )}

                <div className="opening-gradient" />

                <div
                    className="opening-panel"
                    style={{
                        left: `${wedding.opening.position.x}%`,
                        top: `${wedding.opening.position.y}%`,
                        width: `${wedding.opening.position.width}%`,
                    }}
                >
                    <p className="guest-prefix">
                        {wedding.opening.guestPrefix}
                    </p>

                    <h1 className="guest-name">
                        {guest}
                    </h1>

                    <button
                        type="button"
                        className="opening-button"
                        onClick={handleOpen}
                    >
                        <MailOpen size={17} />

                        {wedding.opening.buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
}