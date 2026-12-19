/** Soft mint sky behind light sections: drifting colour blobs + slow light rays. Pure CSS. */
export default function Atmosphere({ rays = true }: { rays?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="atmo-blob left-[-10%] top-[5%] size-[38rem] bg-mint-2" />
      <div className="atmo-blob right-[-12%] bottom-[-10%] size-[34rem] bg-[#d9ebb4] [animation-delay:-8s]" />
      <div className="atmo-blob left-[35%] top-[45%] size-[22rem] bg-white [animation-delay:-14s]" />
      {rays && <div className="atmo-rays" />}
    </div>
  );
}
