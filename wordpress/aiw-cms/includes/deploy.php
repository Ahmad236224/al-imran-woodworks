<?php
/**
 * Rebuild the website after content changes: calls the Vercel Deploy Hook set in
 * Settings → Website (headless), debounced to one call a minute after the last change.
 */

if (!defined('ABSPATH')) exit;

function aiw_schedule_deploy(): void {
    if (!aiw_option('aiw_website', 'deploy_hook')) return;
    if (!wp_next_scheduled('aiw_deploy')) wp_schedule_single_event(time() + 60, 'aiw_deploy');
}

add_action('aiw_deploy', function () {
    $hook = aiw_option('aiw_website', 'deploy_hook');
    if ($hook) wp_remote_post($hook, ['timeout' => 15, 'blocking' => false]);
});

add_action('transition_post_status', function ($new, $old, $post) {
    if (!in_array($post->post_type, ['aiw_product', 'aiw_collection', 'post'], true)) return;
    if ($new === 'publish' || $old === 'publish') aiw_schedule_deploy();
}, 10, 3);

add_action('updated_post_meta', function ($meta_id, $post_id, $key) {
    if (str_starts_with((string) $key, 'aiw_') && get_post_status($post_id) === 'publish') aiw_schedule_deploy();
}, 10, 3);

add_action('update_option_aiw_business', 'aiw_schedule_deploy');
add_action('edit_attachment', 'aiw_schedule_deploy');
