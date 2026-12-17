import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { isMockType, MAX_TOPIC_INPUT, MOCK_TYPES, OPENING_LINE } from '@/lib/interview/mock-interview-config';
import type { AiMarket, AiReplyLang, MockInterviewType } from '@/types/interview-ai-contract-types';

const field = 'mt-1 w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted';

// Prefill from the query string (?type&market&lang&topic) so question/screening pages can deep-link here.
export function MockSessionSetupForm() {
  const { lang, t } = useInterviewT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const marketFilter = useInterviewStore((s) => s.marketFilter);
  const [type, setType] = useState<MockInterviewType>(() => (isMockType(params.get('type')) ? (params.get('type') as MockInterviewType) : 'behavioral'));
  const [market, setMarket] = useState<AiMarket>(() => {
    const m = params.get('market');
    return m === 'vn' || m === 'global' ? m : marketFilter === 'vn' ? 'vn' : 'global';
  });
  const [replyLang, setReplyLang] = useState<AiReplyLang>(() => {
    const l = params.get('lang');
    return l === 'vi' || l === 'en' ? l : lang;
  });
  const [topic, setTopic] = useState(() => (params.get('topic') ?? '').slice(0, MAX_TOPIC_INPUT));

  const start = () => {
    const id = useInterviewStore.getState().createSession({ interviewType: type, market, replyLang, topic: topic.trim() || undefined, firstMessage: OPENING_LINE[replyLang] });
    navigate(`/interview/mock/${id}`);
  };

  return (
    <form className="space-y-4 font-sans" onSubmit={(e) => { e.preventDefault(); start(); }}>
      <label className="block text-[13px] text-text-muted">
        {t('mockType')}
        <select value={type} onChange={(e) => setType(e.target.value as MockInterviewType)} className={`${field} sm:w-64`}>
          {MOCK_TYPES.map((o) => <option key={o.id} value={o.id}>{t(o.label)}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap gap-4">
        <label className="block text-[13px] text-text-muted">
          {t('mockMarket')}
          <select value={market} onChange={(e) => setMarket(e.target.value === 'vn' ? 'vn' : 'global')} className={`${field} sm:w-40`}>
            <option value="vn">{t('marketVn')}</option>
            <option value="global">{t('marketGlobal')}</option>
          </select>
        </label>
        <label className="block text-[13px] text-text-muted">
          {t('mockReplyLang')}
          <select value={replyLang} onChange={(e) => setReplyLang(e.target.value === 'vi' ? 'vi' : 'en')} className={`${field} sm:w-44`}>
            <option value="en">{t('langEnglish')}</option>
            <option value="vi">{t('langVietnamese')}</option>
          </select>
        </label>
      </div>
      <label className="block text-[13px] text-text-muted">
        {t('mockTopic')}
        <textarea value={topic} rows={2} maxLength={MAX_TOPIC_INPUT} placeholder={t('mockTopicPlaceholder')} onChange={(e) => setTopic(e.target.value)} className={field} />
      </label>
      <p className="text-[12.5px] text-text-muted">{t('aiPrivacyNote')}</p>
      <button type="submit" className="btn-primary px-4 py-2 text-[14px]">{t('startMock')}</button>
    </form>
  );
}
