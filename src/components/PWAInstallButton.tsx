import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`${compact ? '' : 'w-full sm:w-auto '}inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{compact ? 'نصب اپ' : 'نصب اپلیکیشن موبایل'}</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`${compact ? '' : 'w-full sm:w-auto '}inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
      >
        <Smartphone className="w-4 h-4 shrink-0 text-sky-600 dark:text-sky-400" />
        <span>{isIOS ? 'نصب روی آیفون' : compact ? 'نسخه موبایل' : 'راهنمای نصب روی موبایل'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 id="pwa-guide-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
                نصب دوره به عنوان اپلیکیشن موبایل
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="بستن راهنمای نصب"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-950/60">
                <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  آیفون و آیپد (Safari)
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>دکمه <strong>Share</strong> (اشتراک‌گذاری) را در پایین یا بالای سافاری بزنید.</li>
                  <li>به پایین اسکرول کرده و گزینه <strong>Add to Home Screen</strong> را انتخاب کنید.</li>
                </ol>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-950/60">
                <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  اندروید و دسکتاپ (Chrome / Edge)
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>منوی سه‌نقطه مرورگر را باز کنید.</li>
                  <li>گزینه <strong>Install app</strong> یا <strong>Add to Home screen</strong> را بزنید.</li>
                </ol>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                پس از نصب، دوره بدون نوار مرورگر و به صورت آفلاین با ذخیره پیشرفت در LocalStorage اجرا می‌شود.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-sm font-medium hover:bg-slate-800 dark:hover:bg-sky-700 transition-colors cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>حالت آفلاین — دوره و پیشرفت شما از حافظه محلی اجرا می‌شود</span>
    </div>
  );
};
