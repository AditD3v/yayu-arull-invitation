import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Gift,
    Copy,
    Check,
    MapPin,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

import { wedding } from "../config";

type WeddingGiftProps = {
    id?: string;
    background?: string;
};

export default function WeddingGift({
    id = "gift",
    background,
}: WeddingGiftProps) {
    const [expanded, setExpanded] =
        useState(wedding.gift.defaultExpanded);

    const [copied, setCopied] = useState("");
    const [notice, setNotice] = useState("");

    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    async function copyText(
        text: string,
        identifier: string
    ) {
        try {
            await navigator.clipboard.writeText(text);

            setCopied(identifier);
            setNotice("Berhasil disalin.");

            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }

            timerRef.current = window.setTimeout(() => {
                setCopied("");
                setNotice("");
            }, 2000);
        } catch {
            window.prompt(
                "Silakan salin informasi berikut:",
                text
            );
        }
    }

    return (
        <section
            id={id}
            className="native-section wedding-gift-section"
            style={{
                backgroundImage: `
          linear-gradient(#FFF8EB35, #FFF8EB65),
          url("${background || wedding.background}")
        `,
            }}
        >
            <div className="wedding-gift-content">
                <h2 className="section-title">
                    {wedding.gift.title}
                </h2>

                <p className="wedding-gift-description">
                    {wedding.gift.description}
                </p>

                <button
                    type="button"
                    className="gift-toggle-button"
                    aria-expanded={expanded}
                    aria-controls={`${id}-details`}
                    onClick={() => setExpanded(!expanded)}
                >
                    <Gift size={17} />

                    {expanded
                        ? "Tutup Detail"
                        : "Lihat Detail"}

                    {expanded ? (
                        <ChevronUp size={15} />
                    ) : (
                        <ChevronDown size={15} />
                    )}
                </button>

                <div
                    id={`${id}-details`}
                    hidden={!expanded}
                >
                    {expanded && (
                        <div className="wedding-gift-details">
                            {wedding.accounts.map((account, index) => {
                                const identifier =
                                    `${account.bank}-${index}`;

                                const isCopied =
                                    copied === identifier;

                                return (
                                    <div
                                        className="bank-account-group"
                                        key={identifier}
                                    >
                                        <h3 className="bank-heading">
                                            {account.bank}
                                        </h3>

                                        <article className="bank-account-card">
                                            <div className="bank-card-header">
                                                <strong>
                                                    {account.bank}
                                                </strong>

                                                <div
                                                    className="bank-card-chip"
                                                    aria-hidden="true"
                                                >
                                                    <span />
                                                    <span />
                                                    <span />
                                                </div>
                                            </div>

                                            <div className="bank-account-information">
                                                <p className="bank-label">
                                                    Nomor Rekening
                                                </p>

                                                <p className="bank-number">
                                                    {account.number}
                                                </p>
                                            </div>

                                            <div className="bank-account-bottom">
                                                <div className="bank-account-owner">
                                                    <p className="bank-label">
                                                        Atas Nama
                                                    </p>

                                                    <p className="bank-owner-name">
                                                        {account.name}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="bank-copy-button"
                                                    onClick={() =>
                                                        void copyText(
                                                            account.number,
                                                            identifier
                                                        )
                                                    }
                                                >
                                                    {isCopied ? (
                                                        <Check size={14} />
                                                    ) : (
                                                        <Copy size={14} />
                                                    )}

                                                    {isCopied
                                                        ? "Disalin"
                                                        : "Salin"}
                                                </button>
                                            </div>
                                        </article>
                                    </div>
                                );
                            })}

                            {wedding.gift.showAddress &&
                                wedding.gift.address && (
                                    <article className="gift-address-card">
                                        <MapPin size={24} />

                                        <h3>
                                            Alamat Pengiriman Hadiah
                                        </h3>

                                        <p>
                                            {wedding.gift.address}
                                        </p>

                                        <button
                                            type="button"
                                            className="gift-address-copy"
                                            onClick={() =>
                                                void copyText(
                                                    wedding.gift.address,
                                                    "address"
                                                )
                                            }
                                        >
                                            {copied === "address" ? (
                                                <Check size={15} />
                                            ) : (
                                                <Copy size={15} />
                                            )}

                                            {copied === "address"
                                                ? "Disalin"
                                                : "Salin Alamat"}
                                        </button>
                                    </article>
                                )}

                            <p
                                className="gift-copy-notice"
                                role="status"
                            >
                                {notice}
                            </p>
                        </div>
                    )}
                </div>

                <p className="gift-thank-you">
                    Thank you for your love and kindness.
                </p>
            </div>
        </section>
    );
}