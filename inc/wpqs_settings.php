<?php if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly


global $wpqs_premium_link, $wpqs_data, $wpqs_pro, $wpdb;

$instructions = wpqs_settings('instructions');
$admin_url = get_admin_url();
?>

<div class="wrap wpqs_settings_div">

        

<div class="icon32" id="icon-options-general"><br></div><h2>WP Quick Shop <?php echo '('.$wpqs_data['Version'].($wpqs_pro?') Pro':')'); ?> - <?php echo __('Settings', 'wp-quick'); ?></h2> 
<?php if(!$wpqs_pro): ?>
<a title="<?php _e('Click here to download pro version', 'wp-quick'); ?>" style="background-color: #25bcf0;    color: #fff !important;    padding: 2px 30px;    cursor: pointer;    text-decoration: none;    font-weight: bold;    right: 0;    position: absolute;    top: 0;    box-shadow: 1px 1px #ddd;" href="http://shop.androidbubbles.com/download/" target="_blank"><?php _e('Already a Pro Member?', 'wp-quick'); ?></a>
<?php endif; ?>






<?php $wpurl = get_bloginfo('wpurl'); ?>



<form action="<?php echo $_SERVER['REQUEST_URI']; ?>" method="post">
<?php wp_nonce_field( 'wpqs_admin', 'wpqs_admin_settings' ); ?>

<?php if($instructions==''){
	
$instructions = __('You can buy multiple products quickly and easily.', 'wp-quick').' '.__('For more detail about the products or services, click on the title link.', 'wp-quick').
__('To do quick shopping, simply add the required quantity (Qty) for ALL the product(s) and/or service(s) you wish to buy, then scroll down to the bottom of the relevant section and click Add to Cart.', 'wp-quick').' '.__('Or simply click buy button for individual purchase and follow the tick for view cart link.', 'wp-quick');
}
?>




<div class="wpqs_notes"></div><br />
<strong><?php _e('Implementation with shortcode', 'wp-quick'); ?>:</strong>
<pre>[WP-QUICKSHOP]<br /><br />[WP-QUICKSHOP type="woocommerce"]<br /><br />[WP-QUICKSHOP type="wp-e-commerce"]</pre>


<?php if(function_exists('wpqs_wc_cats')){ wpqs_wc_cats(); }else{ ?>
<div class="wpqs-pro-features">
<strong><?php echo __('Premium Shortcodes', 'wp-quick'); ?>:</strong><br />
<a href="<?php echo $wpqs_premium_link; ?>" target="_blank" title="<?php _e('Click here to check Premium Shortcode feature', 'wp-quick'); ?>">
<img src="<?php echo plugins_url('images/screenshot-3.png', dirname(__FILE__)); ?>" />
<img src="<?php echo plugins_url('images/screenshot-4.png', dirname(__FILE__)); ?>" />
</a>
</div>
<?php } ?>

<strong><?php _e('Instructions for buyers', 'wp-quick'); ?>:</strong><br />

<textarea name="wpqs_settings[instructions]"><?php echo $instructions; ?></textarea>

<?php
$wpqs_enabled = wpqs_enabled();
?>
<ul class="compatibility_list">
<li><strong><?php _e('List of compatible plugins', 'wp-quick'); ?>:</strong></li>

<li class="wpqs_wc"><a href="<?php echo $admin_url.(!in_array('woocommerce', $wpqs_enabled)?'plugin-install.php?tab=search&s=woocommerce':'admin.php?page=wc-settings'); ?>" target="_blank" title="<?php _e('Click here to install/activate and/or manage ', 'wp-quick');?>WooCommerce"></a></li>

<li class="wpqs_wpec"><a href="<?php echo $admin_url.(!in_array('wp-e-commerce', $wpqs_enabled)?'plugin-install.php?tab=search&s=wp-e-commerce':'options-general.php?page=wpsc-settings'); ?>" target="_blank" title="<?php _e('Click here to install/activate and/or manage ', 'wp-quick'); ?>WP eCommerce"></a></li>

<li class="wpqs_wdp"><a href="<?php echo $admin_url.(!in_array('woocommerce-discounts-plus', $wpqs_enabled)?'plugin-install.php?tab=search&s=woocommerce-discounts-plus':'admin.php?page=wc-settings&tab=plus_discount'); ?>" target="_blank" title="<?php _e('Click here to install/activate and/or manage ', 'wp-quick'); ?> Woocommerce Discounts Plus"></a></li>


</ul>

<p class="submit"><input type="submit" value="<?php _e('Save Changes', 'wp-quick');?>" class="button button-primary" id="submit" name="submit"></p>

</form>
<style type="text/css">
#menu-settings li.current a {
    color: #ff9900 !important;
}
</style>
