<?php
/**
 * Pied de page du thème Beaumont & Associés.
 *
 * @package beaumont-notaires
 */
?>
<footer>
	<div class="container">
		<div class="footer-grid">
			<div class="footer-brand">
				<div class="nav-logo" style="margin-bottom:1rem">
					<div class="logo-emblem">B</div>
					<div class="logo-text">
						<span class="logo-name">Beaumont &amp; Associés</span>
						<span class="logo-subtitle">Notaires Associés — Lyon</span>
					</div>
				</div>
				<p class="footer-desc">Étude notariale familiale au cœur de Lyon depuis 1987. Expertise, discrétion et engagement.</p>
			</div>

			<div>
				<div class="footer-title"><?php esc_html_e( 'Navigation', 'beaumont-notaires' ); ?></div>
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'footer',
						'container'      => false,
						'menu_class'     => 'footer-links',
						'fallback_cb'    => false,
					)
				);
				?>
			</div>

			<div>
				<div class="footer-title"><?php esc_html_e( 'Contact', 'beaumont-notaires' ); ?></div>
				<ul class="footer-links">
					<li style="color:rgba(255,255,255,0.4); font-size:0.82rem; margin-bottom:0.4rem">12 Rue du Président Édouard Herriot<br>69002 Lyon</li>
					<li><a href="tel:+33478234567">04 78 23 45 67</a></li>
					<li><a href="mailto:contact@beaumont-notaires.fr">contact@beaumont-notaires.fr</a></li>
				</ul>
			</div>
		</div>

		<div class="footer-bottom">
			<p class="footer-copy">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. Tous droits réservés.</p>
			<div class="footer-legal">
				<a href="<?php echo esc_url( home_url( '/mentions-legales/' ) ); ?>"><?php esc_html_e( 'Mentions légales', 'beaumont-notaires' ); ?></a>
				<a href="<?php echo esc_url( home_url( '/tarifs/' ) ); ?>"><?php esc_html_e( 'Tarifs & honoraires', 'beaumont-notaires' ); ?></a>
			</div>
		</div>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
