import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type FormEvent,
} from "react";

import {
    CheckCircle2,
    MessageCircleHeart,
    Send,
    LoaderCircle,
    AlertCircle,
    RefreshCw,
} from "lucide-react";

import { wedding } from "../config";

import {
    getWeddingWishes,
    submitRsvp,
    type Attendance,
    type WeddingWish,
} from "../services/rsvp.service";

type RsvpProps = {
    id?: string;
    guest: string;
    background?: string;
};

export default function Rsvp({
    id = "rsvp",
    guest,
    background,
}: RsvpProps) {
    const configured = Boolean(
        wedding.rsvp.apiUrl.trim()
    );

    const [name, setName] = useState(
        guest === wedding.opening.defaultGuest
            ? ""
            : guest
    );

    const [attendance, setAttendance] =
        useState<Attendance>("Hadir");

    const [count, setCount] = useState("1");
    const [message, setMessage] = useState("");

    const [wishes, setWishes] =
        useState<WeddingWish[]>([]);

    const [loadingWishes, setLoadingWishes] =
        useState(configured);

    const [submitting, setSubmitting] =
        useState(false);

    const [notice, setNotice] =
        useState("");

    const [success, setSuccess] =
        useState(false);

    const [wishesError, setWishesError] =
        useState("");

    const submitLock = useRef(false);
    const requestId = useRef(0);

    const fetchWishes = useCallback(async () => {
        if (!configured) {
            setLoadingWishes(false);
            return;
        }

        const currentRequest =
            ++requestId.current;

        setLoadingWishes(true);
        setWishesError("");

        try {
            const data = await getWeddingWishes();

            if (currentRequest === requestId.current) {
                setWishes(data);
            }
        } catch (error) {
            console.error(
                "Fetch wishes error:",
                error
            );

            if (currentRequest === requestId.current) {
                setWishesError(
                    "Ucapan tamu belum dapat dimuat."
                );
            }
        } finally {
            if (currentRequest === requestId.current) {
                setLoadingWishes(false);
            }
        }
    }, [configured]);

    useEffect(() => {
        void fetchWishes();

        return () => {
            requestId.current += 1;
        };
    }, [fetchWishes]);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitLock.current || !configured) {
            return;
        }

        setNotice("");
        setSuccess(false);

        const guestName = name.trim();

        if (!guestName) {
            setNotice("Nama wajib diisi.");
            return;
        }

        const guestCount =
            attendance === "Hadir"
                ? Number(count)
                : 0;

        if (
            attendance === "Hadir" &&
            (
                !Number.isInteger(guestCount) ||
                guestCount < 1 ||
                guestCount > wedding.rsvp.maxGuests
            )
        ) {
            setNotice(
                `Jumlah tamu harus antara 1 sampai ${wedding.rsvp.maxGuests} orang.`
            );

            return;
        }

        submitLock.current = true;

        setSubmitting(true);

        try {
            const result = await submitRsvp({
                name: guestName,
                attendance,
                count: guestCount,
                message: message.trim(),
            });

            setSuccess(true);

            setNotice(
                result.message ||
                "Terima kasih! Konfirmasi berhasil dikirim."
            );

            setMessage("");

            await fetchWishes();
        } catch (error) {
            console.error(
                "Submit RSVP error:",
                error
            );

            setSuccess(false);

            setNotice(
                "Konfirmasi belum dapat dipastikan. Periksa koneksi sebelum mengirim ulang."
            );
        } finally {
            setSubmitting(false);

            submitLock.current = false;
        }
    }

    function formatDate(value: string) {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Asia/Jakarta",
        });
    }

    return (
        <section
            id={id}
            className="native-section rsvp-section"
            style={{
                backgroundImage: `
          linear-gradient(#FFF8EB45, #FFF8EB70),
          url("${background || wedding.background}")
        `,
            }}
        >
            <div className="native-content">
                <h2 className="section-title rsvp-title">
                    {wedding.rsvp.title}
                </h2>

                <form
                    className="rsvp-form"
                    onSubmit={handleSubmit}
                >
                    <label>
                        Nama

                        <input
                            type="text"
                            required
                            maxLength={120}
                            placeholder="Masukkan nama"
                            value={name}
                            disabled={submitting}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                        />
                    </label>

                    <label>
                        Kehadiran

                        <select
                            value={attendance}
                            disabled={submitting}
                            onChange={(event) =>
                                setAttendance(
                                    event.target.value as Attendance
                                )
                            }
                        >
                            <option value="Hadir">
                                Hadir
                            </option>

                            <option value="Tidak Hadir">
                                Tidak Hadir
                            </option>

                            <option value="Masih Ragu">
                                Masih Ragu
                            </option>
                        </select>
                    </label>

                    <label>
                        Jumlah Tamu

                        <select
                            value={
                                attendance === "Hadir"
                                    ? count
                                    : "0"
                            }
                            disabled={
                                attendance !== "Hadir" ||
                                submitting
                            }
                            onChange={(event) =>
                                setCount(event.target.value)
                            }
                        >
                            {attendance !== "Hadir" ? (
                                <option value="0">
                                    0 Orang
                                </option>
                            ) : (
                                Array.from(
                                    {
                                        length: wedding.rsvp.maxGuests,
                                    },
                                    (_, index) => index + 1
                                ).map((number) => (
                                    <option
                                        key={number}
                                        value={number}
                                    >
                                        {number} Orang
                                    </option>
                                ))
                            )}
                        </select>
                    </label>

                    <label>
                        Ucapan Doa

                        <textarea
                            rows={4}
                            maxLength={500}
                            placeholder="Tulis ucapan atau doa..."
                            value={message}
                            disabled={submitting}
                            onChange={(event) =>
                                setMessage(event.target.value)
                            }
                        />
                    </label>

                    <button
                        type="submit"
                        className="action rsvp-submit"
                        disabled={submitting || !configured}
                    >
                        {submitting ? (
                            <>
                                <LoaderCircle
                                    size={17}
                                    className="animate-spin"
                                />

                                Mengirim...
                            </>
                        ) : (
                            <>
                                <Send size={15} />

                                {wedding.rsvp.submitText}
                            </>
                        )}
                    </button>
                </form>

                {!configured && (
                    <p className="rsvp-setup-note">
                        RSVP belum diaktifkan.
                    </p>
                )}

                {notice && (
                    <div
                        className={`rsvp-notice ${success
                                ? "rsvp-success"
                                : "rsvp-error"
                            }`}
                        role="status"
                    >
                        {success ? (
                            <CheckCircle2 size={18} />
                        ) : (
                            <AlertCircle size={18} />
                        )}

                        <span>{notice}</span>
                    </div>
                )}

                <div className="wishes-heading">
                    <h2 className="section-title">
                        {wedding.rsvp.wishesTitle}
                    </h2>

                    <MessageCircleHeart size={26} />
                </div>

                <div className="wishes-toolbar">
                    <span>
                        {wishes.length} Ucapan
                    </span>

                    <button
                        type="button"
                        className="wishes-refresh"
                        disabled={
                            loadingWishes || !configured
                        }
                        onClick={() => void fetchWishes()}
                        aria-label="Muat ulang ucapan"
                    >
                        <RefreshCw
                            size={15}
                            className={
                                loadingWishes
                                    ? "animate-spin"
                                    : ""
                            }
                        />

                        Refresh
                    </button>
                </div>

                <div className="wishes-list">
                    {loadingWishes ? (
                        <div className="wishes-loading">
                            <LoaderCircle
                                size={24}
                                className="animate-spin"
                            />

                            <p>
                                Memuat ucapan tamu...
                            </p>
                        </div>
                    ) : wishesError ? (
                        <div className="wishes-error">
                            <AlertCircle size={22} />

                            <p>{wishesError}</p>

                            <button
                                type="button"
                                className="action"
                                onClick={() => void fetchWishes()}
                            >
                                Coba Lagi
                            </button>
                        </div>
                    ) : wishes.length === 0 ? (
                        <p className="empty-wishes">
                            Jadilah yang pertama memberikan
                            ucapan dan doa.
                        </p>
                    ) : (
                        wishes.map((wish) => (
                            <article
                                key={wish.id}
                                className="wish"
                            >
                                <div className="wish-header">
                                    <strong>
                                        {wish.name}
                                    </strong>

                                    <span
                                        className={
                                            wish.attendance === "Hadir"
                                                ? "attendance attending"
                                                : "attendance"
                                        }
                                    >
                                        {wish.attendance}
                                    </span>
                                </div>

                                <p>{wish.message}</p>

                                <small>
                                    {formatDate(wish.createdAt)}
                                </small>
                            </article>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}