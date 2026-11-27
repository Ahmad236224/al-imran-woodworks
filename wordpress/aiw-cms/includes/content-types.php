<?php
/**
 * Products (aiw_product), Collections (aiw_collection) and journal fields on regular Posts.
 */

if (!defined('ABSPATH')) exit;

add_action('init', function () {
    register_post_type('aiw_product', [
        'label' => 'Products',
        'labels' => ['name' => 'Products', 'singular_name' => 'Product', 'add_new_item' => 'Add product', 'edit_item' => 'Edit product'],
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => false,
        'menu_icon' => 'dashicons-products',
        'menu_position' => 5,
        'supports' => ['title', 'page-attributes'],
    ]);

    // The nine collections are fixed by the website's routes: they can be edited but not added or removed.
    register_post_type('aiw_collection', [
        'label' => 'Collections',
        'labels' => ['name' => 'Collections', 'singular_name' => 'Collection', 'edit_item' => 'Edit collection'],
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => false,
        'menu_icon' => 'dashicons-category',
        'menu_position' => 6,
        'supports' => ['title', 'page-attributes'],
        'capability_type' => 'post',
        'capabilities' => ['create_posts' => 'do_not_allow', 'delete_posts' => 'do_not_allow', 'delete_published_posts' => 'do_not_allow'],
        'map_meta_cap' => true,
    ]);
});

// Journal: Posts are the journal articles.
add_action('admin_menu', function () {
    global $menu;
    foreach ($menu as $i => $item) {
        if (($item[2] ?? '') === 'edit.php') $menu[$i][0] = 'Journal';
    }
    remove_menu_page('edit-comments.php');
});

add_action('add_meta_boxes', function () {
    add_meta_box('aiw_product_fields', 'Product details', fn($p) => aiw_render_fields($p, aiw_product_fields()), 'aiw_product', 'normal', 'high');
    add_meta_box('aiw_collection_fields', 'Collection details', fn($p) => aiw_render_fields($p, aiw_collection_fields()), 'aiw_collection', 'normal', 'high');
    add_meta_box('aiw_post_fields', 'Journal details', fn($p) => aiw_render_fields($p, aiw_post_fields()), 'post', 'normal', 'high');
});

add_action('save_post_aiw_product', fn($id) => aiw_save_fields($id, aiw_product_fields()));
add_action('save_post_aiw_collection', fn($id) => aiw_save_fields($id, aiw_collection_fields()));
add_action('save_post_post', fn($id) => aiw_save_fields($id, aiw_post_fields()));

// Show the URL slug in the product list, since it is the product's address on the site.
add_filter('manage_aiw_product_posts_columns', fn($c) => array_slice($c, 0, 2) + ['aiw_slug' => 'Slug', 'aiw_category' => 'Collection'] + $c);
add_action('manage_aiw_product_posts_custom_column', function ($column, $id) {
    if ($column === 'aiw_slug') echo esc_html(get_post_field('post_name', $id));
    if ($column === 'aiw_category') echo esc_html(AIW_CATEGORIES[get_post_meta($id, 'aiw_category', true)] ?? '—');
}, 10, 2);
