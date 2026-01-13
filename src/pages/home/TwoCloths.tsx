import { Photo } from '@/components/ui/Photo'

/** Why the site looks the way it does: the two sorts of cloth you see over Bir. */
export function TwoCloths() {
  return (
    <section aria-labelledby="two-cloths" className="pb-section">
      <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-[clamp(1.5rem,3vw,4rem)]">
        <Photo
          id="monasteryRoofFlags"
          ratio={0.8}
          sizes="(min-width: 1024px) 40vw, 82vw"
          className="mr-[18vw] lg:col-span-5 lg:mr-0"
          credit="over"
        />
        <div className="flex flex-col justify-between gap-10 px-gutter lg:col-span-7 lg:pl-0">
          <div className="grid gap-x-10 gap-y-6 xl:grid-cols-2">
            <h2 id="two-cloths" className="text-title xl:col-span-2">
              There are two kinds of cloth in the air over Bir
            </h2>
            <p>
              The small kind is hung from roofs, passes and trees by people who live here, always blue, white, red, green,
              yellow: sky, air, fire, water, earth. The wind is meant to carry the printed words to everyone in its path. When
              a flag has faded to nothing, it has done its job.
            </p>
            <p>
              The big kind is roughly forty square metres of nylon with two people under it. It needs the same wind, comes in
              louder colours, and has made a village of farmers, monks and café owners very good at reading the sky. This guide
              hangs on the first kind and will tell you honestly about the second.
            </p>
          </div>
          <Photo id="wingAndRidge" ratio={1.72} sizes="(min-width: 1024px) 55vw, 92vw" className="lg:-mr-0" credit="over" />
        </div>
      </div>
    </section>
  )
}
