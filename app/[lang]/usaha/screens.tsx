// Example screens drawn from invented data, labelled as such on the page. No real product, client or record is shown.

function Screen({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-sm border border-line bg-card p-4 sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-xl font-semibold tracking-[-0.02em]">{title}</span>
        <span className="text-sm text-mute">Contoh, data fiktif</span>
      </figcaption>
      <p className="mt-1 text-sm text-mute">{sub}</p>
      {children}
    </figure>
  );
}

const th = "py-2 text-left font-medium text-mute";
const heading = "mt-8 text-sm font-semibold";

function Rows({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-2 divide-y divide-line border-t border-line text-sm">
      {items.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-6 py-3">
          <dt>{name}</dt>
          <dd className="text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const GOODS = [
  { name: "Beras 5 kg", price: "Rp75.000", sold: "6", left: "14" },
  { name: "Minyak goreng 1 L", price: "Rp19.000", sold: "12", left: "4" },
  { name: "Gula pasir 1 kg", price: "Rp18.000", sold: "9", left: "21" },
];

export const ShopScreen = () => (
  <Screen title="Penjualan hari ini" sub="Sabtu, 12 Desember">
    <dl className="mt-6 border-t border-line pt-4">
      <dt className="text-sm text-mute">Omzet</dt>
      <dd className="mt-1 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">Rp1.275.000</dd>
    </dl>
    <div className="mt-4">
      <Rows items={[["Di toko", "Rp865.000"], ["Pesanan WhatsApp", "Rp235.000"], ["Toko online", "Rp175.000"]]} />
    </div>
    <p className={heading}>Barang terlaris</p>
    <table className="mt-2 w-full border-t border-line text-sm">
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className={th}>Barang</th>
          <th scope="col" className={`${th} px-3 text-right sm:px-6`}>Terjual</th>
          <th scope="col" className={`${th} text-right`}>Sisa stok</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {GOODS.map((g) => (
          <tr key={g.name} className="align-top">
            <th scope="row" className="py-3 text-left font-medium">
              {g.name}
              <span className="block font-normal text-mute">{g.price}</span>
            </th>
            <td className="px-3 py-3 text-right sm:px-6">{g.sold}</td>
            <td className="py-3 text-right">{g.left}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className={heading}>Perlu dibeli lagi</p>
    <Rows items={[["Minyak goreng 1 L", "Sisa 4, minimal 12"], ["Telur 1 kg", "Sisa 3, minimal 10"]]} />
  </Screen>
);

const ANIMALS = [
  { code: "T-014", about: "Betina, 14 bulan", weight: "31,2 kg", health: "Sehat" },
  { code: "T-021", about: "Jantan, 9 bulan", weight: "24,6 kg", health: "Obat cacing 12 Des" },
  { code: "T-027", about: "Betina, 7 bulan", weight: "19,8 kg", health: "Nafsu makan turun" },
];

export const LivestockScreen = () => (
  <Screen title="Daftar ternak" sub="3 dari 38 ekor">
    <table className="mt-6 w-full border-t border-line text-sm">
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className={th}>Ternak</th>
          <th scope="col" className={`${th} px-3 text-right sm:px-6`}>Bobot</th>
          <th scope="col" className={th}>Kesehatan</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {ANIMALS.map((a) => (
          <tr key={a.code} className="align-top">
            <th scope="row" className="py-3 text-left font-medium">
              {a.code}
              <span className="block font-normal text-mute">{a.about}</span>
            </th>
            <td className="whitespace-nowrap px-3 py-3 text-right sm:px-6">{a.weight}</td>
            <td className="py-3">{a.health}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className={heading}>Riwayat timbang T-014</p>
    <Rows items={[["1 Desember", "31,2 kg"], ["1 November", "29,1 kg"], ["1 Oktober", "27,3 kg"]]} />
    <p className={heading}>Laporan Desember</p>
    <Rows items={[["Pakan terpakai", "412 kg"], ["Ternak perlu dicek", "1 ekor"]]} />
  </Screen>
);

const MATERIALS = [
  { name: "Semen 50 kg", stock: "Stok 22 sak", used: "64 sak", cost: "4.000.000" },
  { name: "Besi 10 mm", stock: "Stok 18 batang", used: "120 batang", cost: "9.600.000" },
  { name: "Cat tembok", stock: "Stok 5 kaleng", used: "9 kaleng", cost: "8.550.000" },
];

export const ProjectScreen = () => (
  <Screen title="Renovasi ruko" sub="Biaya bahan per 12 Desember">
    <dl className="mt-6 border-t border-line pt-4">
      <dt className="text-sm text-mute">Sisa anggaran</dt>
      <dd className="mt-1 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">Rp25.850.000</dd>
    </dl>
    <div className="mt-4">
      <Rows items={[["Anggaran bahan", "Rp48.000.000"], ["Sudah terpakai", "Rp22.150.000"]]} />
    </div>
    <p className={heading}>Bahan yang dipakai</p>
    <table className="mt-2 w-full border-t border-line text-sm">
      <thead>
        <tr className="border-b border-line">
          <th scope="col" className={th}>Bahan</th>
          <th scope="col" className={`${th} px-3 text-right sm:px-6`}>Terpakai</th>
          <th scope="col" className={`${th} text-right`}>Biaya (Rp)</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {MATERIALS.map((m) => (
          <tr key={m.name} className="align-top">
            <th scope="row" className="py-3 text-left font-medium">
              {m.name}
              <span className="block font-normal text-mute">{m.stock}</span>
            </th>
            <td className="whitespace-nowrap px-3 py-3 text-right sm:px-6">{m.used}</td>
            <td className="py-3 text-right">{m.cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Screen>
);
