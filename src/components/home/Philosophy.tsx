import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="section bg-ivory">
      <div className="shell grid-editorial gap-y-14">
        <div className="col-span-4 md:col-span-10 md:col-start-2" data-reveal="up">
          <SectionLabel index="02" className="text-walnut">
            The Philosophy of Craft
          </SectionLabel>
          <h2 id="philosophy-title" className="display-m mt-8 max-w-[22ch] md:mt-10">
            Every piece is drawn for the room it lives in, <em className="text-walnut">and made to outlast</em> the fashions around it.
          </h2>
        </div>

        <div className="col-span-4 md:col-span-5 md:col-start-1 lg:col-span-4 lg:col-start-2" data-reveal="mask">
          <Plate media="philosophy-detail" aspect="aspect-[4/5]" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw" parallax={0.1} />
        </div>

        <div className="col-span-4 flex flex-col justify-end gap-10 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7">
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10" data-reveal="up">
            <div>
              <p className="numeral text-[2.75rem] leading-none text-walnut">i.</p>
              <h3 className="title mt-4">Proportion first</h3>
              <p className="mt-3 text-stone-ink">
                Before material or finish, we look at proportion: the height of a leaf against its frame, the rhythm of a groove, the line where cabinetry meets the ceiling.
              </p>
            </div>
            <div>
              <p className="numeral text-[2.75rem] leading-none text-walnut">ii.</p>
              <h3 className="title mt-4">Honest materials</h3>
              <p className="mt-3 text-stone-ink">
                Solid timber, engineered boards and modern surfaces each have a place. We explain what each one is, and choose with you, not for you.
              </p>
            </div>
            <div>
              <p className="numeral text-[2.75rem] leading-none text-walnut">iii.</p>
              <h3 className="title mt-4">Made to fit</h3>
              <p className="mt-3 text-stone-ink">Openings, walls and rooms are rarely standard. Our work starts from your measurements and the way you live.</p>
            </div>
            <div>
              <p className="numeral text-[2.75rem] leading-none text-walnut">iv.</p>
              <h3 className="title mt-4">Detail you can feel</h3>
              <p className="mt-3 text-stone-ink">A handle that falls to hand, an edge that is pleasant to touch, a drawer that closes properly. Small decisions, made deliberately.</p>
            </div>
          </div>
          <Link href="/about" className="eyebrow link-line self-start text-charcoal" data-reveal="fade">
            Read our approach
          </Link>
        </div>
      </div>
    </section>
  );
}
