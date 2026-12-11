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
import { VideosService } from './videos.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { CreateSerieDto } from './dto/create-serie.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Vidéos')
@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  // Films
  @Post('films')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CREATEUR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un nouveau film' })
  @ApiResponse({
    status: 201,
    description: 'Film créé avec succès',
  })
  createFilm(@Body() createFilmDto: CreateFilmDto) {
    return this.videosService.createFilm(createFilmDto);
  }

  @Get('films')
  @Public()
  @ApiOperation({ summary: 'Lister tous les films' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  @ApiQuery({ name: 'genre', required: false, example: 'drama' })
  @ApiQuery({ name: 'pays', required: false, example: 'CI' })
  @ApiQuery({ name: 'annee', required: false, example: 2024 })
  @ApiResponse({
    status: 200,
    description: 'Liste des films',
  })
  findAllFilms(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('genre') genre?: string,
    @Query('pays') pays?: string,
    @Query('annee') annee?: string,
  ) {
    return this.videosService.findAllFilms(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20,
      {
        genre,
        pays,
        annee: annee ? parseInt(annee) : undefined,
      },
    );
  }

  @Get('films/:id')
  @Public()
  @ApiOperation({ summary: 'Obtenir un film par ID' })
  @ApiResponse({
    status: 200,
    description: 'Détails du film',
  })
  @ApiResponse({
    status: 404,
    description: 'Film non trouvé',
  })
  findFilm(@Param('id') id: string) {
    return this.videosService.findFilmById(id);
  }

  @Patch('films/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CREATEUR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mettre à jour un film' })
  @ApiResponse({
    status: 200,
    description: 'Film mis à jour',
  })
  updateFilm(@Param('id') id: string, @Body() updateFilmDto: UpdateFilmDto) {
    return this.videosService.updateFilm(id, updateFilmDto);
  }

  @Delete('films/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un film (Admin)' }}
  @ApiResponse({
    status: 204,
    description: 'Film supprimé',
  })
  deleteFilm(@Param('id') id: string) {
    return this.videosService.deleteFilm(id);
  }

  // Séries
  @Post('series')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CREATEUR')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une nouvelle série' })
  @ApiResponse({
    status: 201,
    description: 'Série créée avec succès',
  })
  createSerie(@Body() createSerieDto: CreateSerieDto) {
    return this.videosService.createSerie(createSerieDto);
  }

  @Get('series')
  @Public()
  @ApiOperation({ summary: 'Lister toutes les séries' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  @ApiResponse({
    status: 200,
    description: 'Liste des séries',
  })
  findAllSeries(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.videosService.findAllSeries(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 20,
    );
  }

  @Get('series/:id')
  @Public()
  @ApiOperation({ summary: 'Obtenir une série par ID' })
  @ApiResponse({
    status: 200,
    description: 'Détails de la série',
  })
  @ApiResponse({
    status: 404,
    description: 'Série non trouvée',
  })
  findSerie(@Param('id') id: string) {
    return this.videosService.findSerieById(id);
  }

  // Évaluations
  @Post(':type/:id/evaluations')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Ajouter une évaluation' })
  @ApiResponse({
    status: 201,
    description: 'Évaluation ajoutée',
  })
  addEvaluation(
    @Param('type') type: string,
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() body: { note: number; commentaire?: string },
  ) {
    if (type !== 'films' && type !== 'series') {
      throw new Error('Type invalide. Utilisez "films" ou "series".');
    }

    return this.videosService.addEvaluation(
      type === 'films' ? 'film' : 'serie',
      id,
      user.id,
      body.note,
      body.commentaire,
    );
  }

  @Get(':type/:id/evaluations')
  @Public()
  @ApiOperation({ summary: 'Obtenir les évaluations d'un contenu' })
  @ApiResponse({
    status: 200,
    description: 'Liste des évaluations',
  })
  getEvaluations(@Param('type') type: string, @Param('id') id: string) {
    if (type !== 'films' && type !== 'series') {
      throw new Error('Type invalide. Utilisez "films" ou "series".');
    }

    return this.videosService.getEvaluations(
      type === 'films' ? 'film' : 'serie',
      id,
    );
  }
}
