<?php if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

	if(!function_exists('sanitize_wpqs_data')){
		function sanitize_wpqs_data( $input ) {
			if(is_array($input)){		
				$new_input = array();	
				foreach ( $input as $key => $val ) {
					$new_input[ $key ] = (is_array($val)?sanitize_wpqs_data($val):sanitize_text_field( $val ));
				}			
			}else{
				$new_input = sanitize_text_field($input);			
				if(stripos($new_input, '@') && is_email($new_input)){
					$new_input = sanitize_email($new_input);
				}
				if(stripos($new_input, 'http') || wp_http_validate_url($new_input)){
					$new_input = esc_url_raw($new_input);
				}			
			}	
			return $new_input;
		}	
	}		
	
	if(!function_exists('wpqs_array_search_values')){

		function wpqs_array_search_values( $m_needle, $a_haystack, $b_strict = false){
			return array_intersect_key( $a_haystack, array_flip( array_keys( $a_haystack, $m_needle, $b_strict)));
		}
		
	}

	if(!function_exists('wpqs_pre')){
		function wpqs_pre($data){
			if(isset($_GET['debug'])){
				wpqs_pree($data);
			}
		}	 
	} 
		
	if(!function_exists('wpqs_pree')){
	function wpqs_pree($data){
				echo '<pre>';
				print_r($data);
				echo '</pre>';	
		
		}	 
	}

	include ('functions-inner.php');

	add_action('wp_loaded', function(){
		add_shortcode('WP-QUICKSHOP', 'woo_shop_tablular');
	});
	


	function wpqs_settings($key, $front=false, $default=''){
		
		
		$settings = get_option('wpqs_settings', array());
		//pree($settings);
		$ret = $default;
		if(array_key_exists($key, $settings)){
			$ret = $settings[$key];
		}
		if($front){
			$ret = nl2br($ret);
		}
		return $ret;
	}
	function woo_shop_tablular($sc_args=array()){
		ob_start();
		
		$sc_args = is_array($sc_args)?$sc_args:array();
		//pree($sc_args);

		$sc_args['type'] = array_key_exists('type', $sc_args)?$sc_args['type']:'';
		$sc_args['cats'] = isset($sc_args['cats'])?$sc_args['cats']:'';
		
		$sc_args['acf'] = isset($sc_args['acf'])?$sc_args['acf']:'';
		
		$sc_args['meta_key'] = isset($sc_args['meta-key'])?$sc_args['meta-key']:'';
		
		$sc_args['sort-by'] = isset($sc_args['sort-by'])?$sc_args['sort-by']:'';
		
		$sc_args['order-by'] = isset($sc_args['order-by'])?$sc_args['order-by']:'';
		
		$sc_args['category-sort-by'] = isset($sc_args['category-sort-by'])?$sc_args['category-sort-by']:'';

		// 1.4.0: optional per-row totals column (row-totals="yes") and AJAX switch (ajax="no" to disable)
		$sc_args['row-totals'] = isset($sc_args['row-totals'])?strtolower($sc_args['row-totals']):'no';
		$sc_args['ajax'] = isset($sc_args['ajax'])?strtolower($sc_args['ajax']):'yes';

		// 1.5.0: toolbar (search/filters/sorting), client side pagination, SKU column, paste/CSV import
		$sc_args['toolbar'] = isset($sc_args['toolbar'])?strtolower($sc_args['toolbar']):'no';
		$sc_args['per-page'] = isset($sc_args['per-page'])?absint($sc_args['per-page']):0;
		$sc_args['show-sku'] = isset($sc_args['show-sku'])?strtolower($sc_args['show-sku']):'no';
		$sc_args['import'] = isset($sc_args['import'])?strtolower($sc_args['import']):'no';
		
		

		$sort_by = $sc_args['sort-by'];
		
		$order_by = strtolower($sc_args['order-by']);
		
		$category_sort_by = strtolower($sc_args['category-sort-by']);
		$category_sort_by_arr = ($category_sort_by?explode(',', $category_sort_by):'');
		
		$category_sort_by_arr = (is_array($category_sort_by_arr)?array_filter($category_sort_by_arr):array());
		
			
        $wpqs_enabled = wpqs_enabled();
		if(
			(
				(($sc_args['type']!='' && $sc_args['type']=='woocommerce') 
					&& 
					in_array('woocommerce', $wpqs_enabled))
					||
					$sc_args['type']==''
				)
				&&
				!is_admin()
					
			){
			
			$acf_fields = $meta_keys = $fields_positions = array();
			
			if($sc_args['acf']){
				$acf_fields = explode(',', $sc_args['acf']);	
			}
			
			//pree($sc_args);
			
			if($sc_args['meta_key']){
				$meta_keys = explode(',', $sc_args['meta_key']);	
			}
			
			if(!empty($sc_args['columns-position'])){
				$fields_positions = explode(',', $sc_args['columns-position']);	
			}			
			//pree($meta_keys);	
			include('wc-products-display.php');
		}

		if(
			(
				(($sc_args['type']!='' && $sc_args['type']=='wp-e-commerce')
				&&
				in_array('wp-e-commerce', $wpqs_enabled))
				||
				$sc_args['type']=='')
			&&
				!is_admin()
			){
				
			include('wpec-products-display.php');
		}
		$out1 = ob_get_contents();		
		ob_end_clean();		
		return $out1;
	}
	
	
	add_action('wp_loaded', 'wpqs_init');
	
		
	function wpqs_woo_in_cart($product_id) {
		if(!function_exists('WC') || !WC()->cart){ return false; }

		foreach(WC()->cart->get_cart() as $key => $val ) {
			$_product = $val['data'];
	 		//pree($_product->get_id());exit;
			if($product_id == $_product->get_id() ) {
				return true;
			}
		}
	 
		return false;
	}	
	
	function wpqs_init(){
		if(!empty($_POST) && isset($_POST['qs_bulk_field'])){
			if ( ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['qs_bulk_field'] ) ), 'qs_bulk' ) ) {

				// 1.4.0: tell the shopper instead of failing silently.
				if(function_exists('wc_add_notice')){
					wc_add_notice(__('Your session has expired. Please reload the page and try again.', 'wp-quick'), 'error');
				}

			} else {

				$wpqs_enabled = wpqs_enabled();

				if(!empty($_POST['prod']) && is_array($_POST['prod'])){
					foreach($_POST['prod'] as $product_id=>$qty){
						$product_id = absint($product_id);
						$qty = absint($qty);
						if($product_id && $qty>0){

							if(in_array('woocommerce', $wpqs_enabled) && function_exists('WC') && WC()->cart){
								if(wpqs_woo_in_cart($product_id)){
									$cart = WC()->cart;
									$cart_id = $cart->generate_cart_id($product_id);
									$cart_item_id   = $cart->find_product_in_cart($cart_id);
									if($cart_item_id){
										$cart->set_quantity($cart_item_id, $qty);
									}
								}else{
									WC()->cart->add_to_cart($product_id, $qty);
								}

							}
							if(in_array('wp-e-commerce', $wpqs_enabled)){
								global $wpsc_cart;
								$parameters = array('quantity' => (int) $qty);
								$wpsc_cart->set_item( $product_id, $parameters, true );

							}

						}
					}
				}

				if(!empty($_POST['var']) && is_array($_POST['var']) && in_array('woocommerce', wpqs_enabled()) && function_exists('WC') && WC()->cart){

					$wpqs_variable_array = sanitize_wpqs_data($_POST['var']);

					foreach ($wpqs_variable_array as $product_id => $single_variable){

						$product_id = absint($product_id);
						$variation_id = isset($single_variable['variation_id']) ? absint($single_variable['variation_id']) : 0;
						$quantity = isset($single_variable['quantity']) ? absint($single_variable['quantity']) : 0;
						$variations = isset($single_variable['variations']) ? (array)$single_variable['variations'] : array();

						if(!$product_id || $variation_id == 0 || $quantity == 0) continue;
						WC()->cart->add_to_cart( $product_id, $quantity, $variation_id, $variations );

					}

				}
			}
		}
	}

	function wpqs_plugin_links($links) { 
		global $wpqs_premium_link, $wpqs_pro;
		
		$settings_link = '<a href="options-general.php?page=wp_quickshop">'.__('Settings', 'wp-quick').'</a>';
		
		if($wpqs_pro){
			array_unshift($links, $settings_link); 
		}else{
			 
			$wpqs_premium_link = '<a href="'.esc_url($wpqs_premium_link).'" title="'.__('Go Premium', 'wp-quick').'" target=_blank>'.__('Go Premium', 'wp-quick').'</a>'; 
			array_unshift($links, $settings_link, $wpqs_premium_link); 
		
		}
		
		
		return $links; 
	}
	
	function wpqs_menu()
	{
		global $wpqs_pro;
		
		$title = 'WP Quick Shop'.($wpqs_pro?' Pro':'');
		
		add_options_page($title, $title, 'install_plugins', 'wp_quickshop', 'wp_quickshop');



	}

	function wp_quickshop(){ 



		if ( !current_user_can( 'install_plugins' ) )  {



			wp_die( __( 'You do not have sufficient permissions to access this page.', 'wp-quick' ) );



		}



		global $wpdb, $wpqs_group, $wpqs_pro;

		
		if(!empty($_REQUEST)){
			if ( 
				! isset( $_REQUEST['wpqs_admin_settings'] ) 
				|| ! wp_verify_nonce( sanitize_text_field( wp_unslash( isset($_POST['wpqs_admin_settings']) ? $_POST['wpqs_admin_settings'] : '' ) ), 'wpqs_admin' ) 
			) {
			
			   
			
			} else {
		
		
				if(isset($_REQUEST['wpqs_settings'])){

                    $wpqs_settings_previous = get_option( 'wpqs_settings', array());
                    $wpqs_settings = isset( $_POST['wpqs_settings'] ) ? (array) $_POST['wpqs_settings'] : array();
					//pree($wpqs_settings);exit;
					foreach($wpqs_settings as $k=>$v){

                        $wpqs_settings_previous[$k] = $wpqs_settings[$k];
                    }

                    update_option( 'wpqs_settings', sanitize_wpqs_data($wpqs_settings_previous) );

                }

				if(isset($_REQUEST['wpqs_styling_settings']) && !$wpqs_pro){

				    $wpqs_styling_settings = $_REQUEST['wpqs_styling_settings'];
                    update_option('wpqs_styling_settings', sanitize_wpqs_data($wpqs_styling_settings));

                }

				if(isset($_REQUEST['wpqs_custom_field'])){
				    $wpqs_custom_field = $_REQUEST['wpqs_custom_field'];
				    update_option('wpqs_custom_field', sanitize_wpqs_data($wpqs_custom_field));
                }
			}
		}
				
		include('wpqs_settings.php');	

		

	}	

	
	if(!function_exists('wpqs_start')){
	function wpqs_start(){	


		}	
	}

	if(!function_exists('wpqs_end')){
	function wpqs_end(){	


		}
	}	

	
	
	function register_wpqs_scripts() {

		wp_enqueue_script(
			'wpqs-scripts',
			plugins_url('js/common.js', dirname(__FILE__)),
			array('jquery'),
			WPQS_VERSION,
			true
		);

        wp_enqueue_script( 'underscore' );

        $wpqs_data = array(

            'this_url' => admin_url( 'options-general.php?page=wp_quickshop' ),
            'nonce' => wp_create_nonce('wpqs_update_options_action'),
            'ajax_url' => admin_url( 'admin-ajax.php' ),
            'cart_url' => function_exists('wc_get_cart_url') ? wc_get_cart_url() : '',
            'i18n' => array(
                'added' => __('Cart updated', 'wp-quick'),
                'options' => __('Options', 'wp-quick'),
                'out_of_stock' => __('Out of stock', 'wp-quick'),
                'all_categories' => __('All categories', 'wp-quick'),
                'no_results' => __('No products match your filters.', 'wp-quick'),
                'page' => __('Page', 'wp-quick'),
                'of' => __('of', 'wp-quick'),
                'prev' => __('Previous', 'wp-quick'),
                'next' => __('Next', 'wp-quick'),
                'import_filled' => __('Filled %d row(s).', 'wp-quick'),
                'import_missing' => __('Not found:', 'wp-quick'),
                'import_options' => __('Choose the remaining options for:', 'wp-quick'),
                'import_empty' => __('Nothing to import. Paste lines like: SKU, quantity', 'wp-quick'),
                'view_cart' => __('View cart', 'wp-quick'),
                'nothing' => __('Please enter a quantity for at least one item.', 'wp-quick'),
                'choose_options' => __('Please choose all options for', 'wp-quick'),
                'error' => __('Something went wrong. Please try again.', 'wp-quick'),
                'order_total' => __('Order total', 'wp-quick'),
                'items' => __('items', 'wp-quick'),
            ),
            'currency' => array(
                'symbol' => function_exists('get_woocommerce_currency_symbol') ? html_entity_decode(get_woocommerce_currency_symbol(), ENT_QUOTES, 'UTF-8') : '',
                'decimals' => function_exists('wc_get_price_decimals') ? wc_get_price_decimals() : 2,
                'decimal_sep' => function_exists('wc_get_price_decimal_separator') ? wc_get_price_decimal_separator() : '.',
                'thousand_sep' => function_exists('wc_get_price_thousand_separator') ? wc_get_price_thousand_separator() : ',',
                'format' => function_exists('get_woocommerce_price_format') ? get_woocommerce_price_format() : '%1$s%2$s',
            ),
            'qs_ajax_nonce' => wp_create_nonce('qs_ajax_nonce_action'),
         );

        wp_localize_script( "wpqs-scripts", "wpqs_obj", $wpqs_data );


	}
	
		
	function wpqs_admin_style() {

	    $wpqs_bootstrap_allowed_pages = array(
	        'wp_quickshop'
        );

	    if(isset($_GET['page']) && in_array($_GET['page'], $wpqs_bootstrap_allowed_pages)){


            wp_enqueue_script('wpqs-popper-scripts', plugins_url('js/popper.min.js', dirname(__FILE__)), array('jquery'));
            wp_enqueue_script('wpqs-bootstrap-scripts', plugins_url('js/bootstrap.min.js', dirname(__FILE__)), array('jquery'));

            wp_register_style('wpqs-bootstrap-style', plugins_url('css/bootstrap.min.css', dirname(__FILE__)));
            wp_enqueue_style( 'wpqs-bootstrap-style' );



        }

		wp_register_style(
			'wpqs-admin',
			plugins_url('css/admin-style.css', dirname(__FILE__)),
			array(),
			filemtime(plugin_dir_path(dirname(__FILE__)) . 'css/admin-style.css')
		);
		wp_enqueue_style( 'wpqs-admin' );
		
	}
			
			
	function wpqs_enabled(){
		
		$status = array();
		
		$active_plugins = apply_filters( 'active_plugins', get_option( 'active_plugins' ) );
		
		if(in_array( 'woocommerce/woocommerce.php',  $active_plugins)){
			$status[] = 'woocommerce';
		}
		if(in_array( 'wp-e-commerce/wp-shopping-cart.php', $active_plugins )){
			$status[] = 'wp-e-commerce';
		}
		if(in_array( 'woocommerce-discounts-plus/index.php', $active_plugins )){
			$status[] = 'woocommerce-discounts-plus';
		}		
		
		if(
				in_array( 'advanced-custom-fields/acf.php', $active_plugins )
			||
				in_array('advanced-custom-fields-pro/acf.php', $active_plugins)
		){
			$status[] = 'acf';
		}
		
		

		return $status;
	}

    add_action('init', function(){

        if(!empty($_POST)){
//            pree($_POST);exit;
        }
    });


	add_action('wp_ajax_nopriv_wpqs_add_variation_to_cart', 'wpqs_add_variation_to_cart');
	add_action('wp_ajax_wpqs_add_variation_to_cart', 'wpqs_add_variation_to_cart');

    function wpqs_add_variation_to_cart() {
//

        if(!empty($_POST)){
            if (
                ! isset( $_POST['qs_ajax_nonce_field'] )
                || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['qs_ajax_nonce_field'] ) ), 'qs_ajax_nonce_action' )
            ) {

                echo 'false';

            } else {


                $product_id      = isset( $_POST['product_id'] ) ? absint( $_POST['product_id'] ) : 0;
                $quantity          = empty( $_POST['quantity'] ) ? 1 : wc_stock_amount( $_POST['quantity'] );
                $variation_id      = isset( $_POST['variation_id'] ) ? absint( $_POST['variation_id'] ) : 0;
                $variations         = ! empty( $_POST['variation'] ) ? array_map( 'wc_clean', wp_unslash( (array) $_POST['variation'] ) ) : array();

                if(!function_exists('WC') || !WC()->cart){ echo 'false'; wp_die(); }

                if(!$product_id || $variation_id == 0 || $quantity == 0){ echo "false"; wp_die();}


                if (WC()->cart->add_to_cart( $product_id, $quantity, $variation_id, $variations ) ) {

                    echo 'true';

                } else {

                    echo 'false';

                }

            }
        }



        die();
    }


    /**
     * 1.4.0: add every row of the quick-shop table to the cart in one AJAX call.
     * Expects: items[] = { product_id, quantity, variation_id, variation{} }
     */
    add_action('wp_ajax_nopriv_wpqs_bulk_add_to_cart', 'wpqs_bulk_add_to_cart');
    add_action('wp_ajax_wpqs_bulk_add_to_cart', 'wpqs_bulk_add_to_cart');

    function wpqs_bulk_add_to_cart(){

        if ( ! isset( $_POST['qs_ajax_nonce_field'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['qs_ajax_nonce_field'] ) ), 'qs_ajax_nonce_action' ) ) {
            wp_send_json_error( array( 'message' => __('Your session has expired. Please reload the page and try again.', 'wp-quick') ), 403 );
        }

        if ( ! function_exists('WC') || ! WC()->cart ) {
            wp_send_json_error( array( 'message' => __('WooCommerce is not ready yet.', 'wp-quick') ) );
        }

        $items = ( isset($_POST['items']) && is_array($_POST['items']) ) ? wp_unslash($_POST['items']) : array();
        $items = array_slice($items, 0, 500); // sanity limit

        $added = 0;
        $errors = array();

        foreach($items as $item){

            if(!is_array($item)){ continue; }

            $product_id   = isset($item['product_id']) ? absint($item['product_id']) : 0;
            $quantity     = isset($item['quantity']) ? wc_stock_amount($item['quantity']) : 0;
            $variation_id = isset($item['variation_id']) ? absint($item['variation_id']) : 0;
            $variation    = ( isset($item['variation']) && is_array($item['variation']) ) ? array_map('wc_clean', $item['variation']) : array();

            if(!$product_id || $quantity <= 0){ continue; }

            $product = wc_get_product($product_id);
            if(!$product || 'publish' !== get_post_status($product_id)){ continue; }

            // Never trust a client supplied variation that does not belong to this product.
            if($variation_id && wp_get_post_parent_id($variation_id) !== $product_id){ continue; }

            wc_clear_notices();

            // The table shows what is already in the cart, so a quantity here is the wanted
            // quantity: update the existing line, otherwise add a new one.
            $cart_id  = WC()->cart->generate_cart_id($product_id, $variation_id, $variation);
            $existing = WC()->cart->find_product_in_cart($cart_id);
            $key = false;

            if($existing){
                $line_product = $variation_id ? wc_get_product($variation_id) : $product;
                if($line_product && $line_product->is_in_stock() && $line_product->has_enough_stock($quantity)){
                    $key = WC()->cart->set_quantity($existing, $quantity);
                }else{
                    wc_add_notice( sprintf( __('Sorry, we do not have enough "%s" in stock.', 'wp-quick'), $product->get_name() ), 'error' );
                }
            }else{
                $key = WC()->cart->add_to_cart($product_id, $quantity, $variation_id, $variation);
            }

            if($key){
                $added++;
            }else{
                $notices = wc_get_notices('error');
                $msg = '';
                if(!empty($notices)){
                    $first = reset($notices);
                    $msg = is_array($first) && isset($first['notice']) ? $first['notice'] : (string)$first;
                }
                $errors[] = wp_strip_all_tags( $msg ? $msg : sprintf( __('Could not add "%s".', 'wp-quick'), $product->get_name() ) );
            }
        }
        wc_clear_notices();

        wp_send_json_success( array(
            'added'      => $added,
            'errors'     => $errors,
            'cart_count' => WC()->cart->get_cart_contents_count(),
            'cart_total' => wp_strip_all_tags( WC()->cart->get_cart_total() ),
            'cart_url'   => wc_get_cart_url(),
        ) );
    }
