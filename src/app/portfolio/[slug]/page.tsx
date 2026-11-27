import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/editorialContent';
import { ProjectPage } from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const dynamicParams = false;
export function generateStaticParams() {
	return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const project = projects.find((entry) => entry.slug === slug);
	if (!project) notFound();
	return {
		title: project.title || `Portfolio · ${project.number}`,
		alternates: { canonical: `/portfolio/${slug}` },
		robots: project.title ? undefined : { index: false, follow: true },
	};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = projects.find((entry) => entry.slug === slug);
	if (!project) notFound();
	return <ProjectPage project={project} content={await fetchSiteContent()} />;
}
