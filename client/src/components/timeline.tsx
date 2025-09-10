import { useEffect, useRef } from 'react';

interface TimelineItem {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  side: 'left' | 'right';
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const timelineItems = timelineRef.current?.querySelectorAll('.timeline-item');
    timelineItems?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={timelineRef} className="max-w-6xl mx-auto" data-testid="timeline">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary to-accent"></div>

        {items.map((item, index) => (
          <div
            key={item.id}
            className={`timeline-item ${item.side} relative flex items-center mb-16`}
            data-testid={`timeline-item-${index}`}
          >
            {item.side === 'left' ? (
              <>
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-card rounded-xl p-6 shadow-xl">
                    <h3 className="text-xl font-bold text-primary mb-2" data-testid={`timeline-title-${index}`}>
                      {item.title}
                    </h3>
                    <h4 className="text-lg font-semibold mb-2" data-testid={`timeline-company-${index}`}>
                      {item.company}
                    </h4>
                    <p className="text-muted-foreground mb-4" data-testid={`timeline-period-${index}`}>
                      {item.period} • {item.location}
                    </p>
                    <ul className="text-sm space-y-2 text-left" data-testid={`timeline-description-${index}`}>
                      {item.description.map((point, pointIndex) => (
                        <li key={pointIndex}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                <div className="w-1/2 pl-8"></div>
              </>
            ) : (
              <>
                <div className="w-1/2 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-card rounded-xl p-6 shadow-xl">
                    <h3 className="text-xl font-bold text-accent mb-2" data-testid={`timeline-title-${index}`}>
                      {item.title}
                    </h3>
                    <h4 className="text-lg font-semibold mb-2" data-testid={`timeline-company-${index}`}>
                      {item.company}
                    </h4>
                    <p className="text-muted-foreground mb-4" data-testid={`timeline-period-${index}`}>
                      {item.period} • {item.location}
                    </p>
                    <ul className="text-sm space-y-2" data-testid={`timeline-description-${index}`}>
                      {item.description.map((point, pointIndex) => (
                        <li key={pointIndex}>• {point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
