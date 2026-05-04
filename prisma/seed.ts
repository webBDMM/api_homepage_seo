import { PrismaClient } from '@prisma/client';
import * as xlsx from 'xlsx';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  const filePath = path.join(__dirname, '../../google-bisnis.xlsx');
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data: any[] = xlsx.utils.sheet_to_json(worksheet);

  console.log(`Found ${data.length} records in Excel.`);

  // Clear existing data before seeding
  await prisma.branch.deleteMany({});
  console.log('Cleared existing data.');

  for (const item of data) {
    await prisma.branch.create({
      data: {
        namaBisnis: item['nama_bisnis'] || '',
        googleMapsUrl: item['url_google_maps'] || null,
        alamat: item['Alamat'] || null,
        kotaKabupaten: item['kota_kabupaten'] || null,
        provinsi: item['propinsi'] || null,
        kodePos: item['kode_pos'] ? String(item['kode_pos']) : null,
        telpUtama: item['telp_utama'] ? String(item['telp_utama']) : null,
        telpLainnya: item['telp_lainnya'] ? String(item['telp_lainnya']) : null,
        jamOperasional: item['jam_operasional'] || null,
        instagram: item['instagram'] || null,
        telpWhatsapp: item['telp_whatsapp'] || null,
      },
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
