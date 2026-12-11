import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateProfilSpectateurDto } from './dto/create-profil-spectateur.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Utilisateurs')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouvel utilisateur' })
  @ApiResponse({
    status: 201,
    description: 'Utilisateur créé avec succès',
  })
  @ApiResponse({
    status: 409,
    description: 'Email déjà utilisé',
  })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'MODERATEUR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lister tous les utilisateurs (Admin)' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  @ApiResponse({
    status: 200,
    description: 'Liste des utilisateurs',
  })
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.usersService.findAll(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20,
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir le profil de l'utilisateur connecté' })
  @ApiResponse({
    status: 200,
    description: 'Profil utilisateur',
  })
  getProfile(@CurrentUser() user: any) {
    return this.usersService.findOne(user.id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtenir un utilisateur par ID' })
  @ApiResponse({
    status: 200,
    description: 'Détails de l'utilisateur',
  })
  @ApiResponse({
    status: 404,
    description: 'Utilisateur non trouvé',
  })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour un utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Utilisateur mis à jour',
  })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Désactiver un utilisateur (Admin)' })
  @ApiResponse({
    status: 204,
    description: 'Utilisateur désactivé',
  })
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  // Profils spectateurs
  @Post(':id/profils')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un profil spectateur' })
  @ApiResponse({
    status: 201,
    description: 'Profil créé avec succès',
  })
  @ApiResponse({
    status: 400,
    description: 'Nombre maximum de profils atteint',
  })
  createProfil(
    @Param('id') id: string,
    @Body() createProfilDto: CreateProfilSpectateurDto,
  ) {
    return this.usersService.createProfilSpectateur(id, createProfilDto);
  }

  @Get(':id/profils')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lister les profils spectateurs d'un utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Liste des profils',
  })
  getProfils(@Param('id') id: string) {
    return this.usersService.getProfilsSpectateur(id);
  }

  @Delete(':id/profils/:profilId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un profil spectateur' })
  @ApiResponse({
    status: 204,
    description: 'Profil supprimé',
  })
  deleteProfil(@Param('id') id: string, @Param('profilId') profilId: string) {
    return this.usersService.deleteProfilSpectateur(id, profilId);
  }
}
