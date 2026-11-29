<?php
/**
 * En-tête du thème Beaumont & Associés.
 *
 * @package beaumont-notaires
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a href="#main-content" class="skip-link"><?php esc_html_e( 'Aller au contenu principal', 'beaumont-notaires' ); ?></a>

<nav id="navbar" class="<?php echo is_front_page() ? '' : 'scrolled'; ?>" aria-label="<?php esc_attr_e( 'Navigation principale', 'beaumont-notaires' ); ?>">
	<div class="nav-container">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="nav-logo">
			<div class="logo-emblem" aria-hidden="true">B</div>
			<div class="logo-text">
				<span class="logo-name">Beaumont &amp; Associés</span>
				<span class="logo-subtitle">Notaires Associés — Lyon</span>
			</div>
		</a>

		<button class="hamburger" id="hamburger" aria-label="<?php esc_attr_e( 'Menu', 'beaumont-notaires' ); ?>" aria-expanded="false">
			<span></span><span></span><span></span>
		</button>

		<?php
		wp_nav_menu(
			array(
				'theme_location' => 'primary',
				'container'      => false,
				'menu_id'        => 'nav-menu',
				'menu_class'     => 'nav-menu',
				'fallback_cb'    => false,
			)
		);
		?>
	</div>
</nav>
