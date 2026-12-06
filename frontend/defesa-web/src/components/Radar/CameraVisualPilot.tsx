import { useEffect, useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";

type Capture = {
    file: File;
    previewUrl: string;
};

interface CaptureInputProps {
    label: string;
    capture: Capture | null;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function CaptureInput({ label, capture, onChange }: CaptureInputProps) {
    return (
        <label className="block cursor-pointer rounded-xl border border-slate-200 p-3 transition hover:border-cyan-400 dark:border-slate-700 dark:hover:border-cyan-700">
            <span className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                {label}
            </span>
            <input
                type="file"
                accept="image/*"
                onChange={onChange}
                className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-50 file:px-3 file:py-2 file:font-semibold file:text-cyan-800 hover:file:bg-cyan-100 dark:text-slate-300 dark:file:bg-cyan-950 dark:file:text-cyan-200"
            />
            {capture ? (
                <img
                    src={capture.previewUrl}
                    alt={`Prévia: ${label}`}
                    className="mt-3 aspect-video w-full rounded-lg bg-slate-950 object-contain"
                />
            ) : (
                <span className="mt-3 flex aspect-video items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                    Selecione uma captura
                </span>
            )}
        </label>
    );
}

async function compareImages(reference: File, current: File): Promise<number> {
    let referenceBitmap: ImageBitmap | null = null;
    let currentBitmap: ImageBitmap | null = null;

    try {
        referenceBitmap = await createImageBitmap(reference);
        currentBitmap = await createImageBitmap(current);
        const canvas = document.createElement("canvas");
        const width = 256;
        const height = 144;
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d", { willReadFrequently: true });

        if (!context) {
            throw new Error("O navegador não conseguiu iniciar a comparação de imagens.");
        }

        context.drawImage(referenceBitmap, 0, 0, width, height);
        const referencePixels = context.getImageData(0, 0, width, height).data;

        context.clearRect(0, 0, width, height);
        context.drawImage(currentBitmap, 0, 0, width, height);
        const currentPixels = context.getImageData(0, 0, width, height).data;

        let changedPixels = 0;
        const totalPixels = width * height;

        for (let index = 0; index < referencePixels.length; index += 4) {
            const referenceRed = referencePixels[index];
            const currentRed = currentPixels[index];
            const referenceGreen = referencePixels[index + 1];
            const currentGreen = currentPixels[index + 1];
            const referenceBlue = referencePixels[index + 2];
            const currentBlue = currentPixels[index + 2];

            if (
                referenceRed === undefined ||
                currentRed === undefined ||
                referenceGreen === undefined ||
                currentGreen === undefined ||
                referenceBlue === undefined ||
                currentBlue === undefined
            ) {
                throw new Error("As capturas têm dados de imagem incompatíveis.");
            }

            const colorDifference =
                Math.abs(referenceRed - currentRed) +
                Math.abs(referenceGreen - currentGreen) +
                Math.abs(referenceBlue - currentBlue);

            if (colorDifference > 48) {
                changedPixels += 1;
            }
        }

        return (changedPixels / totalPixels) * 100;
    } finally {
        referenceBitmap?.close();
        currentBitmap?.close();
    }
}

export default function CameraVisualPilot() {
    const [reference, setReference] = useState<Capture | null>(null);
    const [current, setCurrent] = useState<Capture | null>(null);
    const [difference, setDifference] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [comparing, setComparing] = useState(false);

    useEffect(() => {
        return () => {
            if (reference) {
                URL.revokeObjectURL(reference.previewUrl);
            }
        };
    }, [reference]);

    useEffect(() => {
        return () => {
            if (current) {
                URL.revokeObjectURL(current.previewUrl);
            }
        };
    }, [current]);

    const handleCapture = (
        event: ChangeEvent<HTMLInputElement>,
        updateCapture: Dispatch<SetStateAction<Capture | null>>,
    ) => {
        const file = event.currentTarget.files?.[0];
        event.currentTarget.value = "";

        if (!file) {
            return;
        }

        if (!file.type.startsWith("image/")) {
            setError("Selecione um arquivo de imagem.");
            return;
        }

        if (file.size > 12 * 1024 * 1024) {
            setError("Cada imagem deve ter no máximo 12 MB.");
            return;
        }

        updateCapture({
            file,
            previewUrl: URL.createObjectURL(file),
        });
        setDifference(null);
        setError(null);
    };

    const handleCompare = async () => {
        if (!reference || !current) {
            setError("Selecione a captura de referência e a captura atual.");
            return;
        }

        setComparing(true);
        setError(null);
        setDifference(null);

        try {
            setDifference(await compareImages(reference.file, current.file));
        } catch (comparisonError) {
            const reason =
                comparisonError instanceof Error
                    ? comparisonError.message
                    : "erro inesperado ao ler as imagens.";
            setError(`Não foi possível comparar as capturas: ${reason}`);
        } finally {
            setComparing(false);
        }
    };

    return (
        <section
            aria-labelledby="camera-visual-pilot-heading"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="border-b border-slate-100 p-5 dark:border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                    Pré-piloto local · sem IA
                </p>
                <h3
                    id="camera-visual-pilot-heading"
                    className="mt-1 font-semibold text-slate-900 dark:text-white"
                >
                    Comparar capturas da Ponte Maluche
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Use dois recortes do rio com o mesmo enquadramento para observar a variação visual.
                </p>
            </div>

            <div className="space-y-4 p-5">
                <div className="grid gap-4 md:grid-cols-2">
                    <CaptureInput
                        label="Captura de referência"
                        capture={reference}
                        onChange={(event) => handleCapture(event, setReference)}
                    />
                    <CaptureInput
                        label="Captura atual"
                        capture={current}
                        onChange={(event) => handleCapture(event, setCurrent)}
                    />
                </div>

                <button
                    type="button"
                    onClick={() => void handleCompare()}
                    disabled={comparing || !reference || !current}
                    className="rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                >
                    {comparing ? "Comparando..." : "Comparar imagens"}
                </button>

                {difference !== null && (
                    <div
                        role="status"
                        className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 dark:border-cyan-900/60 dark:bg-cyan-950/30"
                    >
                        <p className="text-sm font-semibold text-cyan-900 dark:text-cyan-200">
                            Variação visual estimada:{" "}
                            {difference.toLocaleString("pt-BR", {
                                minimumFractionDigits: 1,
                                maximumFractionDigits: 1,
                            })}
                            % dos pixels
                        </p>
                        <p className="mt-1 text-xs leading-5 text-cyan-800 dark:text-cyan-300">
                            É apenas uma comparação simples de cores, não identifica a causa da mudança
                            nem mede o nível do rio.
                        </p>
                    </div>
                )}

                {error && (
                    <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300"
                    >
                        {error}
                    </p>
                )}

                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                    As imagens são processadas no navegador e não são enviadas nem salvas pelo sistema.
                    Iluminação, chuva e movimento da água podem gerar diferenças; não use este resultado
                    como alerta operacional.
                </p>
            </div>
        </section>
    );
}
