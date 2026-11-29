<?php
/**
 * Fonctions et configuration du thème Beaumont & Associés.
 *
 * @package beaumont-notaires
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Configuration de base du thème (HTML5, SEO, menus, images à la une).
 */
function beaumont_theme_setup(): void {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);

	register_nav_menus(
		array(
			'primary' => __( 'Navigation principale', 'beaumont-notaires' ),
			'footer'  => __( 'Pied de page', 'beaumont-notaires' ),
		)
	);
}
add_action( 'after_setup_theme', 'beaumont_theme_setup' );

/**
 * Chargement des feuilles de style et scripts (Font Awesome, thème, React sur Tarifs).
 */
function beaumont_enqueue_assets(): void {
	wp_enqueue_style(
		'beaumont-fontawesome',
		'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css',
		array(),
		'6.5.0'
	);

	wp_enqueue_style(
		'beaumont-main-style',
		get_template_directory_uri() . '/assets/css/main.css',
		array( 'beaumont-fontawesome' ),
		'1.0.0'
	);

	wp_enqueue_script(
		'beaumont-main-script',
		get_template_directory_uri() . '/assets/js/main.js',
		array(),
		'1.0.0',
		true
	);

	if ( is_page_template( 'page-tarifs.php' ) ) {
		wp_enqueue_script( 'react-18', 'https://unpkg.com/react@18/umd/react.production.min.js', array(), '18.2.0', true );
		wp_enqueue_script( 'react-dom-18', 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js', array( 'react-18' ), '18.2.0', true );
	}
}
add_action( 'wp_enqueue_scripts', 'beaumont_enqueue_assets' );

/**
 * Déclaration des Custom Post Types : Domaines d'expertise (service) et Équipe (notaire).
 */
function beaumont_register_cpts(): void {
	register_post_type(
		'service',
		array(
			'labels'       => array(
				'name'          => __( 'Services notariaux', 'beaumont-notaires' ),
				'singular_name' => __( 'Service', 'beaumont-notaires' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true,
			'menu_icon'    => 'dashicons-portfolio',
			'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail' ),
			'rewrite'      => array( 'slug' => 'services' ),
		)
	);

	register_post_type(
		'notaire',
		array(
			'labels'       => array(
				'name'          => __( 'Notaires', 'beaumont-notaires' ),
				'singular_name' => __( 'Notaire', 'beaumont-notaires' ),
			),
			'public'       => true,
			'show_in_rest' => true,
			'menu_icon'    => 'dashicons-businessperson',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'custom-fields' ),
		)
	);
}
add_action( 'init', 'beaumont_register_cpts' );

/**
 * Injection des données structurées SEO Schema.org (Notary) dans le <head>.
 */
function beaumont_schema_jsonld(): void {
	if ( ! is_front_page() ) {
		return;
	}
	$schema = array(
		'@context'    => 'https://schema.org',
		'@type'       => 'Notary',
		'name'        => get_bloginfo( 'name' ),
		'description' => get_bloginfo( 'description' ),
		'url'         => home_url( '/' ),
		'telephone'   => '+33478234567',
		'email'       => 'contact@beaumont-notaires.fr',
		'address'     => array(
			'@type'           => 'PostalAddress',
			'streetAddress'   => '12 Rue du Président Édouard Herriot',
			'addressLocality' => 'Lyon',
			'postalCode'      => '69002',
			'addressCountry'  => 'FR',
		),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . '</script>' . "\n";
}
add_action( 'wp_head', 'beaumont_schema_jsonld' );
