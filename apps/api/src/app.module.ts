import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DoctorModule } from './doctor/doctor.module';
import { FamilyModule } from './family/family.module';
import { CaregiverModule } from './caregiver/caregiver.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [AuthModule, UsersModule, DoctorModule, FamilyModule, CaregiverModule, AdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
