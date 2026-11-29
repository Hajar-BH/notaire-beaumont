<?php
/**
 * Page 404 du thème Beaumont & Associés.
 *
 * @package beaumont-notaires
 */

get_header();
?>

<main id="main-content" class="page-404" role="main">
	<div class="content-404">
		<span class="num-404">404</span>
		<h1 class="title-404"><?php esc_html_e( 'Page introuvable', 'beaumont-notaires' ); ?></h1>
		<div class="divider-404"></div>
		<p class="desc-404"><?php esc_html_e( "La page que vous recherchez n'existe pas ou a été déplacée.", 'beaumont-notaires' ); ?></p>
		<div class="actions-404">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn btn-primary">
				<i class="fa-solid fa-house"></i> <?php esc_html_e( "Retour à l'accueil", 'beaumont-notaires' ); ?>
			</a>
		</div>
	</div>
</main>

<?php
get_footer();
