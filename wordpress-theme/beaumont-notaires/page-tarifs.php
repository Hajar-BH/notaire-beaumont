<?php
/**
 * Template Name: Tarifs & Simulateur
 *
 * @package beaumont-notaires
 */

get_header();
?>

<header class="inner-hero">
	<div class="container">
		<span class="section-label"><?php esc_html_e( 'Transparence & information', 'beaumont-notaires' ); ?></span>
		<h1><?php the_title(); ?></h1>
		<p><?php esc_html_e( 'Comprendre la composition des frais de notaire, les émoluments réglementés et estimer votre opération.', 'beaumont-notaires' ); ?></p>
	</div>
</header>

<main id="main-content" class="page-content">
	<section class="sim-box" aria-label="<?php esc_attr_e( 'Simulateur indicatif de frais de notaire', 'beaumont-notaires' ); ?>">
		<div id="react-simulator-root"></div>
	</section>

	<?php
	while ( have_posts() ) :
		the_post();
		the_content();
	endwhile;
	?>
</main>

<?php
get_footer();
