export default function SectionHeading({ eyebrow, title, intro, align = 'center', id }) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className={`eyebrow ${centered ? 'ornament justify-center' : ''}`}><span className='text-burgundy-700'>{eyebrow}</span></p>}
      <h2 id={id} className='mt-3 text-3xl sm:text-4xl'>{title}</h2>
      {intro && <p className='mt-4 text-lg text-muted'>{intro}</p>}
    </div>
  );
}
