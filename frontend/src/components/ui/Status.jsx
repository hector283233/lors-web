import { useTranslation } from "react-i18next";

export function Loading({ className = "" }) {
  const { t } = useTranslation();
  return (
    <div role="status" className={`flex items-center gap-3 py-10 text-muted ${className}`}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-brand" />
      {t("common.loading")}
    </div>
  );
}

export function ErrorMessage({ onRetry, className = "" }) {
  const { t } = useTranslation();
  return (
    <div role="alert" className={`flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-6 text-muted ${className}`}>
      <span>{t("common.error")}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="font-semibold text-brand-dark hover:underline">
          {t("common.retry")}
        </button>
      )}
    </div>
  );
}