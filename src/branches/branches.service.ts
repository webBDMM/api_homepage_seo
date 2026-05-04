import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BranchesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.branch.findMany({
      orderBy: { namaBisnis: 'asc' },
    });
  }

  async findByProvince(provinsi: string) {
    return this.prisma.branch.findMany({
      where: {
        provinsi: {
          contains: provinsi,
          mode: 'insensitive',
        },
      },
      orderBy: { namaBisnis: 'asc' },
    });
  }

  async getGroupedByProvince() {
    const branches = await this.findAll();
    const grouped = branches.reduce((acc, branch) => {
      const provinceName = branch.provinsi || 'Lainnya';
      const cityName = branch.kotaKabupaten || 'Lainnya';

      if (!acc[provinceName]) {
        acc[provinceName] = {
          id: provinceName.toLowerCase().replace(/\s+/g, '-'),
          name: provinceName,
          slug: provinceName.toLowerCase().replace(/\s+/g, '-'),
          totalBranch: 0,
          branches: [], // Flat list for backward compatibility or simple filtering
          cities: {}, // Nested grouping
        };
      }

      const branchData = {
        id: branch.id,
        name: branch.namaBisnis,
        slug: branch.namaBisnis.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
        address: branch.alamat,
        phone: branch.telpUtama,
        whatsapp: branch.telpWhatsapp,
        city: cityName,
        googleMapsUrl: branch.googleMapsUrl,
        jamOperasional: branch.jamOperasional,
      };

      acc[provinceName].branches.push(branchData);
      
      if (!acc[provinceName].cities[cityName]) {
        acc[provinceName].cities[cityName] = {
          name: cityName,
          branches: [],
        };
      }
      acc[provinceName].cities[cityName].branches.push(branchData);
      
      acc[provinceName].totalBranch++;
      return acc;
    }, {});

    // Convert cities object to array and finalize province data
    return Object.values(grouped).map((prov: any) => ({
      ...prov,
      cities: Object.values(prov.cities),
    }));
  }

  async findOne(id: number) {
    return this.prisma.branch.findUnique({
      where: { id },
    });
  }
}
