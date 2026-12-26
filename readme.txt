=== WP Quick Shop ===
Contributors: fahadmahmood
Tags: woocommerce, bulk-orders, quick-order, shopping-cart, wp-e-commerce
Requires at least: 5.8
Tested up to: 7.2
Stable tag: 1.5.2
Requires PHP: 7.4
WC requires at least: 6.0
WC tested up to: 11.5
License: GPL2
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Order many WooCommerce products at once from one shop page, with quantities, stock status and a single add-to-cart step.

== Description ==

* Author: [Fahad Mahmood](https://www.androidbubbles.com/contact)
* Project URI: <http://androidbubble.com/blog/wordpress/plugins/wp-quick-shop>
* Free Version: <http://demo.androidbubble.com/wp-quick-shop>
* Premium Version: <http://demo.ibulb.work/wp-quick-shop>
* License: GPL 3. See License below for copyright jots and titles.

WP Quick Shop is a WooCommerce compatible plugin which enables you to setup a one-page shop for items to sell in bulk. You can add notes for each order item with custom field. WP Quick Shop can be implemented with just a shortcode. Create a page and paste shortcode. On Quick Shop page you can set quantity of items and use add to cart feature instantly. Every item is provided with a button to buy that item individually. Custom field will be saved with order details. Select Custom Field tab and enabled it. You can set custom field type like textarea, text and number. Column heading, field placeholder, tooltip and max length of field can be managed as well. Some styles are available for free and you can add your custom styles as well. Bootstrap is a premium feature as it will involve some complications with your theme templates and you might will require support from us later.

Quick Implementation:
[youtube https://youtu.be/Jft94_xHrvU]

Important!

Visit my blog and suggest good features which you want to see in this plugin.

[Blog][Wordpress][]: <http://androidbubble.com/blog/category/website-development/php-frameworks/wordpress>


== Installation ==
To use WP Quick Shop, you will need:
* 	an installed and configured copy of [WordPress][] (version 5.8 or later, PHP 7.4 or later).
*	FTP, SFTP or shell access to your web host

== Screenshots ==
1. Search Box Feature - (Premium / Optional)
2. Shortcodes - Overview
3. Bootstrap - Styling
4. Custom Field - Customization
5. Custom Field - Implementation
6. Custom Field - Product Page
7. Premium Features

= New Installations =

Method-A:

1. Go to your wordpress admin "yoursite.com/wp-admin"

2. Login and then access "yoursite.com/wp-admin/plugin-install.php?tab=upload

3. Upload and activate this plugin

4. Now go to admin menu -> settings -> WP Quick Shop

5- Use shortcode in any page or post.

6- You can change instructions for buyers (Optional).

Method-B:

1.	Download the WP Quick Shop installation package and extract the files on

	your computer. 
2.	Create a new directory named `WP Quick Shop` in the `wp-content/plugins`

	directory of your WordPress installation. Use an FTP or SFTP client to

	upload the contents of your WP Quick Shop archive to the new directory

	that you just created on your web host.
3.	Log in to the WordPress Dashboard and activate the WP Quick Shop plugin.
4.	Once the plugin is activated, a new **WP Quick Shop** sub-menu will appear in your WordPress admin -> settings menu.

[Quick Start]: <http://androidbubble.com/blog/wordpress/plugins/wp-quick-shop>

== Changelog ==
= 1.5.2 =
* Improved the short description wording and reduced the tags to five relevant ones.
* Tested up to WordPress 7.2.
* Version bump to 1.5.2. No functional code changes.
= 1.5.1 =
* Updated for compatibility with the latest WordPress release (7.1).
* Maintenance release.
= 1.5.0 =
* New: toolbar with search (name or SKU), category filter and "in stock only" toggle: [WP-QUICKSHOP toolbar="yes"].
* New: sortable column headers (item, price, SKU, stock) when the toolbar is on; sorting keeps products inside their category.
* New: pagination: [WP-QUICKSHOP per-page="20"]. Quantities you enter are kept while paging and filtering.
* New: SKU column: [WP-QUICKSHOP show-sku="yes"].
* New: paste or upload a list of "SKU, quantity" lines to fill the table: [WP-QUICKSHOP import="yes"]. Variation SKUs select the matching options.
* Compatibility: declared compatible with WooCommerce High-Performance Order Storage (HPOS).
* Example: [WP-QUICKSHOP toolbar="yes" per-page="20" show-sku="yes" row-totals="yes" import="yes"]
= 1.4.0 =
* New: bulk "Add to Cart" now works over AJAX (no page reload) with a "Cart updated" message, cart total and "View cart" link. Add ajax="no" to the shortcode to use the classic form post.
* New: quantity steppers (+/-) that respect stock, backorders and min/max rules.
* New: live order total bar, and an optional per-row Total column: [WP-QUICKSHOP row-totals="yes"] (also positionable via columns-position="...,item_total,...").
* New: prices use WooCommerce formatting (currency position, decimals, tax display, variable price ranges) and follow the chosen variation.
* New: visible "Options" button for variable products; variations now match on every selected attribute and each row keeps its own state.
* New: "Out of stock" and "On backorder" labels in the Stock column.
* Security: escaped output throughout the table, settings screens and custom field; capability checks on settings and AJAX option saving; nonce failures now show a message; the product meta box save is nonce protected; custom CSS can no longer break out of its style tag.
* Fix: Pro custom field no longer uses PHP sessions (WooCommerce session instead), so page caching and Site Health work; custom field values are saved correctly again (the AJAX URL was undefined) and the add-to-cart filter now returns cart item data.
* Fix: fatal error on pages where WooCommerce is not active; PHP notices for missing shortcode attributes and category slug.
* Fix: scripts and styles are versioned by plugin version instead of the current minute, so browsers can cache them.
* Fix: quantity "blur, change" binding that never fired for blur.
* Compatibility: tested up to WordPress 7.1 and WooCommerce 11.5; requires WordPress 5.8+ and PHP 7.4+.
= 1.3.2 =
* Fix: This plugin has been closed as of October 30, 2024 and is not available for download. This closure is temporary, pending a full review. [30/10/2024][Thanks to Nick Sotiropoulos]
= 1.3.1 =
* Default qty. value managed on the quick shop page. [26/01/2024][Thanks to Nick Sotiropoulos]
= 1.3.0 =
* Re-arrangement of the categories on the quick shop page. [17/01/2024][Thanks to Nick Sotiropoulos]
= 1.2.9 =
* Titles can be displayed without anchors using CSS, items can be displayed using meta-keys too. [21/12/2023][Thanks to Nick Sotiropoulos]
= 1.2.8 =
* Quick shop columns position can be arranged with the settings. [19/12/2023][Thanks to Nick Sotiropoulos]
= 1.2.7 =
* Category based products grid on quick shop. [18/11/2023][Thanks to Nick Sotiropoulos]
= 1.2.6 =
* Updated version with ACF compatibility. [14/11/2023][Thanks to Nick Sotiropoulos]
= 1.2.5 =
* Updated version for WordPress. [02/05/2023]
= 1.2.4 =
* Updated version for WordPress.
= 1.2.3 =
* Variable product options added. [Thanks to Santi Sánchez & Team Ibulb Work]
= 1.2.2 =
* Premium features list added.
= 1.2.1 =
* Demo links added, screenshots updated.
= 1.2.0 =
* A few improvements on product page regarding custom field.
= 1.1.9 =
* A few improvements on settings page.
= 1.1.8 =
* A few improvements including alphabetic sorting and search box. [Thanks to Team AndroidBubbles & Arjun mp Gupta]
= 1.1.7 =
* Another PHP notices fixed.
= 1.1.6 =
* Improved version with bootstrap and custom field. [Thanks to GP Themes & Ibulb Work Teams]
= 1.1.5 =
* Languages added. [Thanks to Abu Usman]
= 1.1.2 =
* Sanitized input and fixed direct file access issues.
= 1.1.0 =
* Shortcode enhancements.

== Upgrade Notice ==
= 1.5.2 =
Recommended update with clearer listing text and tested compatibility with WordPress 7.2. No functional changes, so it is safe to update.
= 1.5.1 =
Maintenance update for the latest WordPress release (7.1). Safe to update.
= 1.3.2 =
Fix: This plugin has been closed as of October 30, 2024 and is not available for download. This closure is temporary, pending a full review.
= 1.3.1 =
Default qty. value managed on the quick shop page.
= 1.3.0 =
Re-arrangement of the categories on the quick shop page.
= 1.2.9 =
Titles can be displayed without anchors using CSS, items can be displayed using meta-keys too.
= 1.2.8 =
Quick shop columns position can be arranged with the settings.
= 1.2.7 =
Category based products grid on quick shop.
= 1.2.6 =
Updated version with ACF compatibility.
= 1.2.5 =
Updated version for WordPress.
= 1.2.4 =
Updated version for WordPress.
= 1.2.3 =
Variable product options added.
= 1.2.2 =
Premium features list added.
= 1.2.1 =
Demo links added, screenshots updated.
= 1.2.0 =
A few improvements on product page regarding custom field.
= 1.1.9 =
A few improvements on settings page.
= 1.1.8 =
A few improvements including alphabetic sorting and search box.
= 1.1.7 =
Another PHP notice fixed.
= 1.1.6 =
Improved version with bootstrap and custom field.
= 1.1.5 =
Languages added.
= 1.1.2 =
Sanitized input and fixed direct file access issues.
= 1.1.0 =
Shortcode enhanced.

== Frequently Asked Questions ==

= How to implement WP Quick Shop? =
Shortcodes are provided under shortcodes tab on settings page.

[youtube http://www.youtube.com/watch?v=06YsWy7ijYs]

= How to use custom field in on Quick Shop page? =
There is a tab "Custom Field" to add field with some settings. You may select type, column heading, placeholder, tooltip and max length of that field.
[youtube https://youtu.be/1fBxE9y8yQY]

= Can I change style of Quick Shop page? =
Yes, you can change style from styling tab. Default, bootstrap or custom styling options are available.

= How to display selected categories on Quick Shop page? =
Under shortcode tab on settings page there is a selection area for WooCommerce product categories. Select categories and a shortcode will be generated according to selection. Use this shortcode to display products from selected categories.


= If we have 100's of products? = 

If we have 100's of products then we have to scroll and search for each product so, do this plugin has search option which results only in quick shop?

You can enable search option to search products from General Settings tab on settings page.

[youtube https://youtu.be/rRKYoalkyJc]


= Upgrades =

To *upgrade* an existing installation of WP Quick Shop to the most recent release:

1.	Download the WP Quick Shop installation package and extract the files on your computer. 
2.	Upload the new PHP files to `wp-content/plugins/wp-quick-shop`,	overwriting any existing WP Quick Shop files that are there.
3.	Log in to your WordPress administrative interface immediately in order to see whether there are any further tasks that you need to perform to complete the upgrade.
4.	Enjoy your newer and hotter installation of WP Quick Shop 

[WordPress Plugins]: <https://www.androidbubbles.com/extends/wordpress/plugins>


== License ==
This WordPress Plugin is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 2 of the License, or any later version. This free software is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details. You should have received a copy of the GNU General Public License along with this software. If not, see http://www.gnu.org/licenses/gpl-2.0.html.
