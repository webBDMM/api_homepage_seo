import { Controller, Get, Param, Query } from '@nestjs/common';
import { BranchesService } from './branches.service';

@Controller('branches')
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Get()
  findAll(@Query('provinsi') provinsi?: string) {
    if (provinsi) {
      return this.branchesService.findByProvince(provinsi);
    }
    return this.branchesService.findAll();
  }

  @Get('grouped')
  getGrouped() {
    return this.branchesService.getGroupedByProvince();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.branchesService.findOne(+id);
  }
}
