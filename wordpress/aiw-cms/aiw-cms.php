<?php
/**
 * Plugin Name: Al-Imran CMS (headless)
 * Description: Content model and REST feed for the Al-Imran Wood Works Next.js site. Products, collections, journal posts and business details are edited here; the site pulls them from /wp-json/aiw/v1/content at build time.
 * Version: 1.0.0
 * Requires PHP: 8.0
 * Author: Al-Imran Wood Works
 */

if (!defined('ABSPATH')) exit;

define('AIW_CMS_DIR', __DIR__);

require_once AIW_CMS_DIR . '/includes/fields.php';
require_once AIW_CMS_DIR . '/includes/content-types.php';
require_once AIW_CMS_DIR . '/includes/settings.php';
require_once AIW_CMS_DIR . '/includes/rest.php';
require_once AIW_CMS_DIR . '/includes/import.php';
require_once AIW_CMS_DIR . '/includes/deploy.php';
