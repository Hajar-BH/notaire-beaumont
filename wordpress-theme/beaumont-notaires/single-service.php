<?php
/**
 * Gabarit d'un service notarial (Custom Post Type : service).
 *
 * @package beaumont-notaires
 */

get_header();

while ( have_posts() ) :
	the_post();
	?>
	<header class="inner-hero">
		<div class="container">
			<span class="section-label"><?php esc_html_e( 'Expertise notariale', 'beaumont-notaires' ); ?></span>
			<h1><?php the_title(); ?></h1>
			<?php if ( has_excerpt() ) : ?>
				<p><?php echo esc_html( get_the_excerpt() ); ?></p>
			<?php endif; ?>
		</div>
	</header>

	<main id="main-content" class="page-content">
		<a href="<?php echo esc_url( home_url( '/#services' ) ); ?>" class="btn btn-navy">
			<i class="fa-solid fa-arrow-left"></i> <?php esc_html_e( 'Tous les domaines', 'beaumont-notaires' ); ?>
		</a>

		<?php the_content(); ?>

		<div class="cta-box">
			<h3><?php esc_html_e( 'Votre projet notarial', 'beaumont-notaires' ); ?></h3>
			<p><?php esc_html_e( 'Partagez-nous votre situation pour préparer votre rendez-vous efficacement.', 'beaumont-notaires' ); ?></p>
			<a href="<?php echo esc_url( home_url( '/#contact' ) ); ?>" class="btn btn-primary">
				<?php esc_html_e( 'Prendre rendez-vous', 'beaumont-notaires' ); ?>
			</a>
		</div>
	</main>
	<?php
endwhile;

get_footer();
