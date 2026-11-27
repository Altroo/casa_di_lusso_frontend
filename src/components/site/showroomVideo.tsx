'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import type { SiteSettings } from '@/types/websiteTypes';
import { useYouTubeConsent, youtubeVideoId } from '@/utils/privacyPreferences';
import { designAsset } from '@/data/editorialContent';
import styles from './editorial.module.sass';

export default function ShowroomVideo({ settings }: { settings: SiteSettings }) {
	const [playing, setPlaying] = useState(false);
	const [failed, setFailed] = useState(false);
	const [confirmed, setConfirmed] = useState(false);
	const remembered = useYouTubeConsent();
	const youtubeId = youtubeVideoId(settings.video_url || '');
	return (
		<section className={`${styles.soft} ${styles.section}`} aria-label="Présentation de Casa di Lusso">
			<div className={styles.wrap}>
				<div className={styles.videoFrame}>
					{playing && youtubeId ? (
						remembered || confirmed ? (
							<iframe
								src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
								title="Présentation de Casa di Lusso"
								allow="autoplay; encrypted-media; picture-in-picture"
								allowFullScreen
								referrerPolicy="strict-origin-when-cross-origin"
							/>
						) : (
							<div className={styles.videoConsent}>
								<p>
									La lecture de cette vidéo vous connecte à YouTube.{' '}
									<Link href="/cookies">Consulter les préférences de cookies.</Link>
								</p>
								<button type="button" className={styles.button} onClick={() => setConfirmed(true)}>
									Lire la vidéo YouTube
								</button>
							</div>
						)
					) : playing && settings.video_url ? (
						<video
							src={settings.video_url}
							poster={designAsset('video-poster.webp')}
							controls
							autoPlay
							playsInline
							onError={() => {
								setFailed(true);
								setPlaying(false);
							}}
						/>
					) : (
						<>
							<Image
								src={playing ? '/assets/casa/promo-video-cdl.gif' : designAsset('video-poster.webp')}
								alt="Présentation de Casa di Lusso"
								fill
								unoptimized={playing}
								sizes="90vw"
							/>
							<button
								type="button"
								onClick={() => setPlaying((value) => !value)}
								aria-label={playing ? 'Mettre la présentation en pause' : 'Lire la présentation de Casa di Lusso'}
							>
								{playing ? (
									<span style={{ color: 'var(--ink)' }}>Ⅱ</span>
								) : (
									<Image src={designAsset('e5987.svg')} alt="" width={22} height={22} />
								)}
							</button>
						</>
					)}
				</div>
				<div>
					<p className={styles.eyebrow}>Casa di Lusso</p>
					<h3>Présentation de Casa di Lusso</h3>
					<p role={failed ? 'status' : undefined}>
						{failed
							? 'La vidéo est temporairement indisponible.'
							: 'La vidéo se charge lorsque vous choisissez de la lire.'}
					</p>
				</div>
			</div>
		</section>
	);
}
