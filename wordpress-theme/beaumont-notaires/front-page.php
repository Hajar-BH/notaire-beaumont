<?php
/**
 * Page d'accueil dynamique (WordPress Front Page).
 *
 * @package beaumont-notaires
 */

get_header();
?>

<main id="main-content">
	<section id="services">
		<div class="container">
			<div class="services-header">
				<span class="section-label"><?php esc_html_e( "Nos domaines d'expertise", 'beaumont-notaires' ); ?></span>
				<h2 class="section-title"><?php esc_html_e( 'Ce que nous faisons pour vous', 'beaumont-notaires' ); ?></h2>
				<div class="gold-divider center"></div>
			</div>

			<div class="services-grid stagger" id="services-grid">
				<?php
				$services_query = new WP_Query(
					array(
						'post_type'      => 'service',
						'posts_per_page' => 6,
						'orderby'        => 'menu_order',
						'order'          => 'ASC',
					)
				);

				if ( $services_query->have_posts() ) :
					while ( $services_query->have_posts() ) :
						$services_query->the_post();
						?>
						<article class="service-card">
							<div class="service-icon"><i class="fa-solid fa-scale-balanced"></i></div>
							<h3 class="service-name"><?php the_title(); ?></h3>
							<p class="service-desc"><?php echo esc_html( get_the_excerpt() ); ?></p>
							<a href="<?php the_permalink(); ?>" class="service-link">
								<?php esc_html_e( 'En savoir plus', 'beaumont-notaires' ); ?> <i class="fa-solid fa-arrow-right"></i>
							</a>
						</article>
						<?php
					endwhile;
					wp_reset_postdata();
				endif;
				?>
			</div>
		</div>
	</section>

	<section id="actualites">
		<div class="container">
			<div class="actualites-header">
				<div>
					<span class="section-label"><?php esc_html_e( 'Notre veille juridique', 'beaumont-notaires' ); ?></span>
					<h2 class="section-title" style="margin-bottom:0"><?php esc_html_e( 'Actualités & Conseils', 'beaumont-notaires' ); ?></h2>
				</div>
				<a href="<?php echo esc_url( get_permalink( get_option( 'page_for_posts' ) ) ); ?>" class="btn btn-navy">
					<?php esc_html_e( 'Toutes les actualités', 'beaumont-notaires' ); ?> <i class="fa-solid fa-arrow-right"></i>
				</a>
			</div>

			<div class="actu-grid">
				<?php
				$news_query = new WP_Query(
					array(
						'post_type'      => 'post',
						'posts_per_page' => 3,
					)
				);

				if ( $news_query->have_posts() ) :
					while ( $news_query->have_posts() ) :
						$news_query->the_post();
						?>
						<article class="actu-card">
							<div class="actu-body">
								<h3 class="actu-title"><?php the_title(); ?></h3>
								<p class="actu-excerpt"><?php echo esc_html( get_the_excerpt() ); ?></p>
								<div class="actu-meta">
									<i class="fa-regular fa-calendar"></i>
									<span><?php echo esc_html( get_the_date() ); ?></span>
								</div>
								<a href="<?php the_permalink(); ?>" class="service-link" style="margin-top:1rem; display:inline-flex">
									<?php esc_html_e( "Lire l'article", 'beaumont-notaires' ); ?> <i class="fa-solid fa-arrow-right"></i>
								</a>
							</div>
						</article>
						<?php
					endwhile;
					wp_reset_postdata();
				endif;
				?>
			</div>
		</div>
	</section>
</main>

<?php
get_footer();
