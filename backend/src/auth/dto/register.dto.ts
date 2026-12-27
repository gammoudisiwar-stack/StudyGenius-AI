import { IsEmail, IsString, MinLength, IsIn, IsOptional } from 'class-validator';
import { UserRole } from '../../entities/user.entity';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  // Le rôle administrateur ne peut pas être choisi à l'inscription
  @IsIn([UserRole.STUDENT, UserRole.TEACHER])
  @IsOptional()
  role?: UserRole;
}


