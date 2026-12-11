import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { CreateSerieDto } from './dto/create-serie.dto';

@Injectable()
export class VideosService {
  constructor(private prisma: PrismaService) {}

  // Films
  async createFilm(createFilmDto: CreateFilmDto) {
    const film = await this.prisma.film.create({
      data: {
        titrePrincipal: createFilmDto.titrePrincipal,
        titreOriginal: createFilmDto.titreOriginal,
        synopsis: createFilmDto.synopsis,
        anneeProduction: createFilmDto.anneeProduction,
        dureeTotale: createFilmDto.dureeTotale,
        posterUrl: createFilmDto.posterUrl,
        bannerUrl: createFilmDto.bannerUrl,
        trailerUrl: createFilmDto.trailerUrl,
        classificationAge: createFilmDto.classificationAge,
        statutPublication: createFilmDto.statutPublication,
        disponibleStreaming: createFilmDto.disponibleStreaming,
        disponibleTelechargement: createFilmDto.disponibleTelechargement,
        dateSortie: createFilmDto.dateSortie
          ? new Date(createFilmDto.dateSortie)
          : null,
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        pays: {
          include: {
            pays: true,
          },
        },
      },
    });

    return film;
  }

  async findAllFilms(
    page: number = 1,
    limit: number = 20,
    filters?: {
      genre?: string;
      pays?: string;
      annee?: number;
      statut?: string;
    },
  ) {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (filters?.genre) {
      where.genres = {
        some: {
          genre: {
            slug: filters.genre,
          },
        },
      };
    }

    if (filters?.pays) {
      where.pays = {
        some: {
          pays: {
            code: filters.pays,
          },
        },
      };
    }

    if (filters?.annee) {
      where.anneeProduction = filters.annee;
    }

    if (filters?.statut) {
      where.statutPublication = filters.statut;
    } else {
      // Par défaut, ne montrer que les films publiés
      where.statutPublication = 'PUBLIE';
    }

    const [films, total] = await Promise.all([
      this.prisma.film.findMany({
        where,
        skip,
        take: limit,
        include: {
          genres: {
            include: {
              genre: {
                select: {
                  id: true,
                  nom: true,
                  slug: true,
                },
              },
            },
          },
          pays: {
            include: {
              pays: {
                select: {
                  code: true,
                  nom: true,
                },
              },
            },
          },
          _count: {
            select: {
              evaluations: true,
              favoris: true,
            },
          },
        },
        orderBy: { dateCreation: 'desc' },
      }),
      this.prisma.film.count({ where }),
    ]);

    // Calculer la note moyenne pour chaque film
    const filmsAvecNotes = await Promise.all(
      films.map(async (film) => {
        const noteAggregate = await this.prisma.evaluation.aggregate({
          where: { filmId: film.id },
          _avg: { note: true },
        });

        return {
          ...film,
          noteMoyenne: noteAggregate._avg.note || 0,
        };
      }),
    );

    return {
      data: filmsAvecNotes,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findFilmById(id: string) {
    const film = await this.prisma.film.findUnique({
      where: { id },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        pays: {
          include: {
            pays: true,
          },
        },
        langues: {
          include: {
            langue: true,
          },
        },
        professionnels: {
          include: {
            professionnel: {
              select: {
                id: true,
                prenom: true,
                nom: true,
                nomScene: true,
                photoUrl: true,
              },
            },
          },
        },
        medias: {
          where: { actif: true },
          select: {
            id: true,
            type: true,
            urlFichier: true,
            qualite: true,
            tailleOctets: true,
          },
        },
        _count: {
          select: {
            evaluations: true,
            commentaires: true,
            favoris: true,
          },
        },
      },
    });

    if (!film) {
      throw new NotFoundException('Film non trouvé');
    }

    // Calculer la note moyenne
    const noteAggregate = await this.prisma.evaluation.aggregate({
      where: { filmId: film.id },
      _avg: { note: true },
    });

    return {
      ...film,
      noteMoyenne: noteAggregate._avg.note || 0,
    };
  }

  async updateFilm(id: string, updateFilmDto: UpdateFilmDto) {
    await this.findFilmById(id);

    const film = await this.prisma.film.update({
      where: { id },
      data: {
        ...updateFilmDto,
        dateModification: new Date(),
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
      },
    });

    return film;
  }

  async deleteFilm(id: string) {
    await this.findFilmById(id);

    await this.prisma.film.delete({
      where: { id },
    });

    return { message: 'Film supprimé avec succès' };
  }

  // Séries
  async createSerie(createSerieDto: CreateSerieDto) {
    const serie = await this.prisma.serie.create({
      data: {
        titrePrincipal: createSerieDto.titrePrincipal,
        titreOriginal: createSerieDto.titreOriginal,
        synopsis: createSerieDto.synopsis,
        anneeProduction: createSerieDto.anneeProduction,
        posterUrl: createSerieDto.posterUrl,
        bannerUrl: createSerieDto.bannerUrl,
        classificationAge: createSerieDto.classificationAge,
        statutPublication: createSerieDto.statutPublication,
        disponibleStreaming: createSerieDto.disponibleStreaming,
        enCours: createSerieDto.enCours,
      },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
      },
    });

    return serie;
  }

  async findAllSeries(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [series, total] = await Promise.all([
      this.prisma.serie.findMany({
        where: { statutPublication: 'PUBLIE' },
        skip,
        take: limit,
        include: {
          genres: {
            include: {
              genre: true,
            },
          },
          pays: {
            include: {
              pays: true,
            },
          },
          _count: {
            select: {
              saisons: true,
              evaluations: true,
            },
          },
        },
        orderBy: { dateCreation: 'desc' },
      }),
      this.prisma.serie.count({ where: { statutPublication: 'PUBLIE' } }),
    ]);

    return {
      data: series,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findSerieById(id: string) {
    const serie = await this.prisma.serie.findUnique({
      where: { id },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        pays: {
          include: {
            pays: true,
          },
        },
        saisons: {
          include: {
            _count: {
              select: {
                episodes: true,
              },
            },
          },
          orderBy: { numeroSaison: 'asc' },
        },
        _count: {
          select: {
            saisons: true,
            evaluations: true,
          },
        },
      },
    });

    if (!serie) {
      throw new NotFoundException('Série non trouvée');
    }

    return serie;
  }

  // Évaluations
  async addEvaluation(
    contentType: 'film' | 'serie',
    contentId: string,
    utilisateurId: string,
    note: number,
    commentaire?: string,
  ) {
    if (note < 1 || note > 5) {
      throw new BadRequestException('La note doit être entre 1 et 5');
    }

    const data: any = {
      utilisateurId,
      note,
      commentaire,
    };

    if (contentType === 'film') {
      data.filmId = contentId;
    } else {
      data.serieId = contentId;
    }

    const evaluation = await this.prisma.evaluation.create({
      data,
      include: {
        utilisateur: {
          select: {
            id: true,
            prenom: true,
            nom: true,
            avatarUrl: true,
          },
        },
      },
    });

    return evaluation;
  }

  async getEvaluations(contentType: 'film' | 'serie', contentId: string) {
    const where: any = {};

    if (contentType === 'film') {
      where.filmId = contentId;
    } else {
      where.serieId = contentId;
    }

    const evaluations = await this.prisma.evaluation.findMany({
      where,
      include: {
        utilisateur: {
          select: {
            id: true,
            prenom: true,
            nom: true,
            avatarUrl: true,
          },
        },
      },
      orderBy: { dateCreation: 'desc' },
    });

    return evaluations;
  }
}
