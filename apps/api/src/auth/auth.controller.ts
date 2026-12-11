import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  HttpCode,
  HttpStatus,
  Ip,
  Headers,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard';
import { Public } from './decorators/public.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Authentification')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('inscription')
  @ApiOperation({ summary: 'Inscription d\'un nouvel utilisateur' })
  @ApiResponse({ status: 201, description: 'Utilisateur créé avec succès' })
  @ApiResponse({ status: 409, description: 'Email déjà utilisé' })
  async inscription(
    @Body() dto: {
      email: string;
      motDePasse: string;
      prenom: string;
      nom: string;
      telephone?: string;
      paysId?: string;
    },
  ) {
    return this.authService.inscription(dto);
  }

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('connexion')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Connexion d\'un utilisateur' })
  @ApiResponse({ status: 200, description: 'Connexion réussie' })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  async connexion(
    @Request() req,
    @Body() dto: { email: string; motDePasse: string },
    @Ip() ip: string,
    @Headers('user-agent') userAgent: string,
  ) {
    return this.authService.connexion(dto.email, dto.motDePasse, ip, userAgent);
  }

  @UseGuards(JwtAuthGuard)
  @Post('deconnexion')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Déconnexion de l\'utilisateur' })
  async deconnexion(@Request() req) {
    const jeton = req.headers.authorization?.replace('Bearer ', '');
    return this.authService.deconnexion(req.user.id, jeton);
  }

  @Public()
  @UseGuards(JwtRefreshGuard)
  @Post('rafraichir')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rafraîchir le token d\'accès' })
  async rafraichirToken(@Request() req) {
    return this.authService.rafraichirToken(req.user.refreshToken);
  }

  @Public()
  @Post('mot-de-passe/demander-reinitialisation')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Demander une réinitialisation de mot de passe' })
  async demanderReinitialisationMotDePasse(@Body() dto: { email: string }) {
    return this.authService.demanderReinitialisationMotDePasse(dto.email);
  }

  @Public()
  @Post('mot-de-passe/reinitialiser')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Réinitialiser le mot de passe' })
  async reinitialiserMotDePasse(
    @Body() dto: { jeton: string; nouveauMotDePasse: string },
  ) {
    return this.authService.reinitialiserMotDePasse(dto.jeton, dto.nouveauMotDePasse);
  }

  @Public()
  @Post('verifier-email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier l\'email avec le token' })
  async verifierEmail(@Body() dto: { jeton: string }) {
    return this.authService.verifierEmail(dto.jeton);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profil')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Récupérer le profil de l\'utilisateur connecté' })
  async getProfil(@Request() req) {
    return req.user;
  }
}
