import { Suspense } from 'react';
import { StudioBrowser } from './browser';
import { Opening } from './opening';
import { StudioPanel } from './panel';
import { SearchJump } from './searchJump';
import { renderStudio } from './renderer';
import { studioViews } from './views';
import { translate, type Language } from './localization';
import { VisitorTools } from './visitor';
import { finishes, testimonials } from './content';

export function StudioSite({ path, language }: { path: string; language: Language }) {
	const view = studioViews(path, language);
	return <>
		<a className="skip-link" href="#main">{translate(language, 'Aller au contenu')}</a>
		{renderStudio(view.header(path === '/'), language)}
		<main id="main" tabIndex={-1}>
			{renderStudio(view.content(), language, {
				leadImage: true,
				panels: {
					materials: <StudioPanel mode="sample" panels={finishes.map((_, i) => renderStudio(view.expertise(i), language))} />,
					reviews: <StudioPanel mode="review" panels={testimonials.map((_, i) => renderStudio(view.reviews(i), language))} />,
				},
			})}
		</main>
		{renderStudio(view.footer(), language)}
		<Suspense fallback={null}><SearchJump /></Suspense>
		<VisitorTools key={path + language} language={language} />
		<StudioBrowser language={language} path={path} menuContent={renderStudio(view.menu(), language)} />
		{path === '/' && <Opening language={language} />}
	</>;
}
