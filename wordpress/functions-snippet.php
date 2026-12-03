<?php
/**
 * 薬剤師採用サイト（tkyakuzai-）の CSS / JS
 * 子テーマの functions.php の最後に、この下の部分を追記してください（先頭の <?php は不要です）。
 *
 * ・下の配列に書いた固定ページのときだけ読み込みます。
 * ・ページを増やしたら、スラッグをここに足してください。
 * ・ファイルは子テーマの中の tkyakuzai/ フォルダに置きます。
 *     tkyakuzai/tkyakuzai.css
 *     tkyakuzai/tkyakuzai.js
 * ・バージョン番号に filemtime を使っているので、ファイルを上書きすれば古いキャッシュが自動で切り替わります。
 */
add_action( 'wp_enqueue_scripts', function () {
	$tkyakuzai_pages = array( 'pharmacist' );
	if ( ! is_page( $tkyakuzai_pages ) ) {
		return;
	}
	$dir = get_stylesheet_directory();
	$uri = get_stylesheet_directory_uri();

	wp_enqueue_style(
		'tkyakuzai-fonts',
		'https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&family=Shippori+Mincho+B1:wght@600;700&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'tkyakuzai',
		$uri . '/tkyakuzai/tkyakuzai.css',
		array( 'tkyakuzai-fonts' ),
		filemtime( $dir . '/tkyakuzai/tkyakuzai.css' )
	);
	wp_enqueue_script(
		'tkyakuzai',
		$uri . '/tkyakuzai/tkyakuzai.js',
		array(),
		filemtime( $dir . '/tkyakuzai/tkyakuzai.js' ),
		array( 'in_footer' => true, 'strategy' => 'defer' )
	);
}, 20 );
