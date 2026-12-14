import React, { useState } from 'react';
import {
  FaChartLine,
  FaCircleCheck,
  FaCircleExclamation,
  FaCloudArrowUp,
  FaLightbulb,
  FaListCheck,
  FaRegFileLines,
  FaSpinner,
  FaWandMagicSparkles,
} from 'react-icons/fa6';
import http from '../../shared/utils/http';
import PageHeader from '../../shared/components/layout/PageHeader';

interface CVAnalysisResult {
  success: boolean;
  data?: any;
  error?: string;
}

const FEATURES = [
  { icon: FaChartLine, label: 'Đánh giá điểm mạnh' },
  { icon: FaListCheck, label: 'Chỉ ra điểm cần cải thiện' },
  { icon: FaLightbulb, label: 'Gợi ý tối ưu hồ sơ' },
];

const getErrorMessage = (error: unknown) => {
  const data = (error as { response?: { data?: { error?: string; message?: string } } })?.response?.data
  return data?.error || data?.message || 'Không phân tích được CV, vui lòng thử lại.'
}

type Analysis = {
  score?: number;
  experience_level?: string;
  summary?: string;
  key_skills?: string[];
  strengths?: string[];
  improvements?: string[];
  recommended_roles?: string[];
};

// Gemini tra ve chuoi JSON (co the boc trong ```json ... ```) -> doi sang object de hien thi
const parseAnalysis = (data: unknown): Analysis | null => {
  if (data && typeof data === 'object') return data as Analysis;
  if (typeof data !== 'string') return null;
  const start = data.indexOf('{');
  const end = data.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    // Gemini doi khi xuong dong ngay trong chuoi JSON -> doi ky tu dieu khien thanh dau cach
    return JSON.parse(data.slice(start, end + 1).replace(/[\u0000-\u001F]+/g, ' '));
  } catch {
    return null;
  }
};

const toList = (value: unknown): string[] =>
  Array.isArray(value) ? value.map(v => (typeof v === 'string' ? v : JSON.stringify(v))) : [];

const scoreColor = (score: number) =>
  score >= 75 ? 'text-emerald-600 bg-emerald-50 ring-emerald-200'
    : score >= 50 ? 'text-amber-600 bg-amber-50 ring-amber-200'
    : 'text-rose-600 bg-rose-50 ring-rose-200';

const AnalysisView = ({ data }: { data: unknown }) => {
  const analysis = parseAnalysis(data);
  if (!analysis) {
    return (
      <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-700 ring-1 ring-slate-200/70">
        {typeof data === 'string' ? data : JSON.stringify(data, null, 2)}
      </pre>
    );
  }
  const score = Number(analysis.score ?? (analysis as Record<string, unknown>).job_fit_score);
  const sections = [
    { title: 'Kỹ năng nổi bật', items: toList(analysis.key_skills), chips: true },
    { title: 'Điểm mạnh', items: toList(analysis.strengths) },
    { title: 'Cần cải thiện', items: toList(analysis.improvements) },
    { title: 'Vị trí phù hợp', items: toList(analysis.recommended_roles), chips: true },
  ].filter(section => section.items.length > 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        {Number.isFinite(score) ? (
          <div className={`flex size-24 shrink-0 flex-col items-center justify-center rounded-2xl ring-1 ${scoreColor(score)}`}>
            <span className="text-3xl font-bold leading-none">{Math.round(score)}</span>
            <span className="mt-1 text-xs font-medium">/ 100 điểm</span>
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          {analysis.experience_level ? (
            <p className="text-sm text-slate-500">Cấp độ kinh nghiệm: <b className="text-slate-800">{analysis.experience_level}</b></p>
          ) : null}
          {analysis.summary ? <p className="mt-1 text-slate-700">{analysis.summary}</p> : null}
        </div>
      </div>
      {sections.map(section => (
        <div key={section.title}>
          <h3 className="mb-2 font-semibold text-slate-900">{section.title}</h3>
          {section.chips ? (
            <div className="flex flex-wrap gap-2">
              {section.items.map(item => (
                <span key={item} className="rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary">{item}</span>
              ))}
            </div>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {section.items.map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <FaCircleCheck className="mt-0.5 shrink-0 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

const CVAnalysisPage: React.FC = () => {
  const [_file, setFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CVAnalysisResult | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await http.post<CVAnalysisResult>(
        '/cv-analysis/upload',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      setResult(response.data);
    } catch (error) {
      setResult({ success: false, error: getErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  const handleTextAnalysis = async () => {
    if (!cvText.trim()) return;

    setLoading(true);
    try {
      // Gui noi dung CV trong body (form) thay vi query string: CV dai se vuot gioi han do dai URL
      const response = await http.post<CVAnalysisResult>(
        '/cv-analysis/analyze',
        new URLSearchParams({ cvText }),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
      );

      setResult(response.data);
    } catch (error) {
      setResult({ success: false, error: getErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mx-auto py-8 px-4 max-w-4xl">
      <PageHeader
        icon={FaWandMagicSparkles}
        title="Phân tích CV"
        description="Để AI đánh giá CV và gợi ý cách giúp hồ sơ của bạn nổi bật hơn"
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, label }) => (
          <div key={label} className="surface-card flex items-center gap-3 p-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
              <Icon />
            </span>
            <p className="text-sm font-medium text-slate-700">{label}</p>
          </div>
        ))}
      </div>

      <div className="surface-card p-6 sm:p-8">
        <label className="group relative flex cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center transition-colors hover:border-primary-300 hover:bg-primary-50/60">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-white text-3xl text-primary ring-1 ring-primary-100 shadow-card transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-glow group-hover:ring-transparent">
            <FaCloudArrowUp />
          </span>
          <div>
            <p className="text-base font-semibold text-slate-900">Tải CV của bạn lên</p>
            <p className="mt-1 text-sm text-slate-500">
              Nhấp để chọn tệp <span className="mx-1 text-slate-300">•</span> PDF, DOC, DOCX
            </p>
          </div>
          {_file ? (
            <span className="inline-flex max-w-full items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[13px] font-medium text-slate-700 ring-1 ring-slate-200">
              <FaRegFileLines className="shrink-0 text-primary" />
              <span className="truncate">{_file.name}</span>
            </span>
          ) : null}
          {loading ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/75 backdrop-blur-sm">
              <div className="relative size-10">
                <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary border-r-accent"></div>
              </div>
              <p className="text-sm font-medium text-slate-600">Đang phân tích...</p>
            </div>
          ) : null}
          <input
            type="file"
            onChange={handleFileUpload}
            accept=".pdf,.doc,.docx"
            className="hidden"
          />
        </label>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200"></div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500">hoặc</span>
          <div className="h-px flex-1 bg-slate-200"></div>
        </div>

        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <FaRegFileLines className="text-primary" />
            Dán nội dung CV
          </p>
          <textarea
            value={cvText}
            onChange={(e) => setCvText(e.target.value)}
            placeholder="Dán nội dung CV vào đây..."
            className="h-44 w-full resize-y rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-100"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleTextAnalysis}
              disabled={loading || !cvText.trim()}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 text-base font-semibold text-white shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100 sm:w-auto"
            >
              {loading ? <FaSpinner className="size-4 animate-spin" /> : <FaWandMagicSparkles className="size-4" />}
              Phân tích CV
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="surface-card mt-6 animate-fade-in-up overflow-hidden">
          {result.success ? (
            <>
              <div className="flex items-center gap-3 border-b border-slate-100 bg-emerald-50/60 px-6 py-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-600">
                  <FaCircleCheck />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Phân tích hoàn tất</h2>
                  <p className="text-sm text-slate-500">Kết quả đánh giá CV của bạn</p>
                </div>
              </div>
              <div className="p-6">
                <AnalysisView data={result.data} />
              </div>
            </>
          ) : (
            <div className="flex items-start gap-3 bg-rose-50/60 px-6 py-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-lg text-rose-500">
                <FaCircleExclamation />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Lỗi</h2>
                <p className="mt-0.5 text-sm text-rose-600">{result.error}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
};

export default CVAnalysisPage;
