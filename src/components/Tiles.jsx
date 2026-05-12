import Image from 'next/image';

const Tiles = () => (
  <div className="row gx-md-4 gy-4 align-items-stretch">
    {/* Left column: stacked pair */}
    <div className="col-md-6 d-flex flex-column gap-4">
      <figure className="rounded overflow-hidden m-0 shadow-sm" style={{ flex: 1 }}>
        <Image
          src="/img/dent5.webp"
          alt="Medicare Dental Clinic – Clinic Interior"
          width={600}
          height={380}
          style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '180px', display: 'block' }}
        />
      </figure>
      <figure className="rounded overflow-hidden m-0 shadow-sm" style={{ flex: 1 }}>
        <Image
          src="/img/dent6.webp"
          alt="Medicare Dental Clinic – Modern Equipment"
          width={600}
          height={380}
          style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '180px', display: 'block' }}
        />
      </figure>
    </div>

    {/* Right column: single tall image */}
    <div className="col-md-6">
      <figure className="rounded overflow-hidden m-0 shadow-sm h-100">
        <Image
          src="/img/dent7.webp"
          alt="Medicare Dental Clinic – Patient Care"
          width={600}
          height={780}
          style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '360px', display: 'block' }}
        />
      </figure>
    </div>
  </div>
);

export default Tiles;
