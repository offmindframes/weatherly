import React, { useEffect } from 'react';
import { DayPartCard } from '../components/DayPartCard';
import { TenDayChart } from '../components/TenDayChart';
import { AppSettings, UnifiedDay } from '../types/weather';

interface TenDayViewProps {
  days: UnifiedDay[];
  settings: AppSettings;
  nowTimeIso: string;
  focusedDate: string | null;
  onClearFocus: () => void;
  onSelectDay: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

export const TenDayView: React.FC<TenDayViewProps> = ({
  days,
  settings,
  nowTimeIso,
  focusedDate,
  onClearFocus,
  onSelectDay,
  onHoverDay,
}) => {
  const tenDays = days.slice(0, 10);

  useEffect(() => {
    if (!focusedDate) return;
    const el = document.getElementById(`day-card-${focusedDate}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const timer = window.setTimeout(onClearFocus, 1800);
    return () => {
      window.clearTimeout(timer);
    };
  }, [focusedDate, onClearFocus]);

  return (
    <div className="view-stack">
      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Прогноз на 10 дней</h2>
            <p className="section-sub">Нажми на день на графике, чтобы перейти к его карточке</p>
          </div>
        </div>
        <TenDayChart
          days={tenDays}
          settings={settings}
          onSelectDay={onSelectDay}
          onHoverDay={onHoverDay}
        />
      </section>

      <div className="day-cards-list">
        {tenDays.map((day) => (
          <DayPartCard
            key={day.date}
            domId={`day-card-${day.date}`}
            day={day}
            settings={settings}
            nowTimeIso={nowTimeIso}
            highlighted={focusedDate === day.date}
          />
        ))}
      </div>
    </div>
  );
};
