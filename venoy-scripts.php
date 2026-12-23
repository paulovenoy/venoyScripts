<?php
/**
 * Plugin Name: venoyScripts
 * Description: Carrega scripts individuais com o shortcode [venoy script="titulo"].
 * Author: Paulo Venoy
 * Version: 1.0.0
 */
defined( 'ABSPATH' ) || exit;

add_shortcode( 'venoy', function ( $atts ) {
    $atts = shortcode_atts( array( 'script' => '' ), $atts, 'venoy' );
    $id = $atts['script'];
    $catalog = array(
        'titulo',
        'volte',
        'progresso',
        'topo',
        'ano',
        'rede',
        'leitura',
        'sumario',
        'faq',
        'expandir',
        'busca',
        'fonte',
        'senha',
        'limite',
        'cep',
        'telefone',
        'arquivo',
        'altura',
        'cupom',
        'frete',
        'quantidade',
        'prazo',
        'desconto',
        'rodizio',
        'tema',
        'digitar',
        'dialogo',
        'relogio',
        'compartilhar',
        'aviso'
    );
    if ( in_array( $id, $catalog, true ) ) {
        wp_enqueue_script(
            'venoy-' . $id,
            plugins_url( 'scripts/' . $id . '.js', __FILE__ ),
            array(),
            '1.0.0',
            true
        );
    }
    return '';
} );
