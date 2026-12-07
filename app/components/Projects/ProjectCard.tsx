import Image from 'next/image';
import Button from '../common/Buttons/Button';
import IconDocument from '@/app/assets/icons/document.svg';
import IconLink from '@/app/assets/icons/link.svg';

interface ProjectCardProps {
    project: {
        image_url: string;
        title: string;
        description: string;
        homepage?: string;
        case_study?: {
            problem: string;
            solution: string;
        };
    };
    onOpenModal: () => void;
}

function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
    const { image_url, title, description, homepage, case_study } = project;
    const hasCaseStudy = Boolean(
        case_study?.problem.trim() || case_study?.solution.trim(),
    );

    return (
        <article className="group flex flex-col h-full overflow-hidden rounded-2xl bg-white dark:bg-dark-20 border border-gray-200 dark:border-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            {/* Project Image */}
            <figure className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-dark-10">
                {image_url &&
                    (homepage ? (
                        <a
                            href={homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visitar o site do projeto ${title}`}
                            className="absolute inset-0 block">
                            <Image
                                src={image_url}
                                alt={`Prévia visual do projeto ${title}`}
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                fill
                            />
                        </a>
                    ) : (
                        <Image
                            src={image_url}
                            alt={`Prévia visual do projeto ${title}`}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            fill
                        />
                    ))}
            </figure>

            {/* Project Information */}
            <div className="flex flex-col flex-grow p-6 sm:p-8">
                <h3 className="font-poppins font-bold text-xl text-gray-900 dark:text-white">
                    {title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400 line-clamp-3">
                    {description}
                </p>

                {/* Project Actions */}
                <div className="mt-auto pt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    {homepage && (
                        <Button
                            variant="purple-blue"
                            content="Visualizar site"
                            IconComponent={IconLink}
                            altImage="Visualizar site"
                            pathLink={homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto min-w-[190px] min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                        />
                    )}

                    {hasCaseStudy && (
                        <Button
                            variant="outline"
                            content="Ver estudo de caso"
                            IconComponent={IconDocument}
                            altImage="Estudo de caso"
                            onClick={onOpenModal}
                            className="w-full sm:w-auto min-w-[190px] min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                        />
                    )}
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
