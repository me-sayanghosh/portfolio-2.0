'use client';

import { useModal } from '../../../context/ModalContext';
import { ACHIEVEMENTS } from '../../../lib/data/achievements';
import Section from '../../../components/ui/section';

export default function HomeAchievementsSection() {
  const { openHackathonModal } = useModal();

  return (
    <Section title="Achievements">
      <ul>
        {ACHIEVEMENTS.map((ach) => {
          const hasStory = ach.id === 'gfg-hackfest';
          const body = (
            <>
              <h3 className="font-semibold text-ink">{ach.title}</h3>
              <span aria-hidden="true" className="hidden flex-1 self-center border-t border-dashed border-line transition-colors group-hover:border-accent sm:block" />
              <span className="text-sm text-muted">
                {ach.event}
                {hasStory && <span className="ml-2 font-semibold text-accent">Read story →</span>}
              </span>
            </>
          );
          const row = 'group flex w-full flex-col gap-x-3 py-1.5 text-left sm:flex-row sm:items-baseline';
          return (
            <li key={ach.id} id={ach.id}>
              {hasStory ? (
                <button type="button" onClick={openHackathonModal} className={row}>{body}</button>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
