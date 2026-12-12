import { TRAIN } from "@/data/train-content";
import { Reveal } from "@/components/ui/reveal";
import { TrainProgram } from "@/components/sections/train/train-program";

export const TrainPrograms = (): React.JSX.Element => {
  return (
    <section
      className="tr-programs"
      id="programs"
      aria-labelledby="tr-programs-label"
    >
      <div className="tr-programs-header">
        <Reveal>
          <p className="section-label" id="tr-programs-label">
            {TRAIN.programsLabel}
          </p>
        </Reveal>
        <Reveal delay={1}>
          <ol className="tr-programs-index" aria-label="Program overview">
            {TRAIN.programs.map((program) => (
              <li key={program.id}>
                <a href={`#${program.id}`}>
                  <span>{program.number}</span>
                  {program.title.replace(" Training", "")}
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <div className="tr-programs-stack">
        {TRAIN.programs.map((program) => (
          <TrainProgram key={program.id} program={program} />
        ))}
      </div>
    </section>
  );
};
