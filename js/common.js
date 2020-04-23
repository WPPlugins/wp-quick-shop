// JavaScript Document
jQuery(document).ready(function($){
	$('.box-product.qs-content .qty-box').on('blur, change', function(){
		var obj = $(this);
		var val = obj.val();
		var row = obj.parents().closest('tr');
		var btn = row.find('.add_to_cart_button');
		var minq = parseInt(btn.attr('data-quantity-min')); 
		var maxq = parseInt(btn.attr('data-quantity-max')); 

		if((minq==0 || (minq>0 && val>=minq)) || val==0){
			btn.attr('data-quantity', val);
		}
		if(maxq>0 && val>maxq){
			btn.attr('data-quantity', maxq);
		}
		
		
		
	});		
	
	$('.box-product.qs-content .wpsc_buy_button').on('click', function(){
		var obj = $(this);
		obj.parent().find('.added_to_cart').remove();
		$.post(
			wpsc_ajax.ajaxurl, 
			{
				'action': 'wpsc_update_quantity',
				'key':-1,
				'product_id':   $(this).attr('data-product_id'),
				'wpsc_ajax_action': 'wpsc_update_quantity',
				'wpsc_ajax_action': 'add_to_cart',
				'wpsc_quantity_update': $(this).attr('data-quantity'),
				'wpsc_update_quantity': true
				
			}, 
			function(response){
				$(obj).parent().append('<a title="Successfuly added." class="added_to_cart"></a>');
				
			}
		);		
	});
	var wpqs_methods = {
	}
	$('.wpqs_cats, .wpec_cats').on('change', function(){
		//console.log($(this).val());
		if($(this).val()!=null){
			//console.log($(this).val());
			//console.log($(this).attr('class'));
			var ids = $(this).val();
			$('.'+$(this).attr('class')+'_code').html(ids.join());
		}

	});
	
	if($('.wpqs_cats, .wpec_cats').length>0){
		$('.wpqs_cats, .wpec_cats').trigger('change');
	}


	$('body').on('focusout','[name^="_wpqs_custom_field"]',  function(){

		console.log($(this));
		var custom_field_value = $(this).val();

		if(custom_field_value.length > 0) {
			var data = {
				action: "wpqs_save_custom_field_callback",
				_wpqs_custom_field: custom_field_value,
				product_id: $(this).data('id'),
			}


			jQuery.post(wpso.ajaxurl, data, function (response) {
				console.log(response);
			});
		}
	});

	$('.wpqs_settings_div .nav-tab').click(function () {


			$(this).siblings().removeClass('nav-tab-active');
			$(this).addClass('nav-tab-active');
			$(this).index();
			$('.nav-tab-content, form:not(.wrap.ims-import-export-print-div .nav-tab-content)').hide();
			$('.nav-tab-content').eq($(this).index()).show();
			window.history.replaceState('', '', wpqs_obj.this_url + '&t=' + $(this).index());
			$('form input[name="wpqs_tn"]').val($(this).index());
			wpqs_obj.wp_ims_tab = $(this).index();

			// wos_trigger_selected_ie();

	});

	$('input[name^="wpqs_styling_settings"]').on('change', function() {

		if($(this).prop('checked') == true){


			$(this).parents('.card').find('.card-header .wpqs_checkbox_tick_wrapper').removeClass('d-none');


		}else{

			$(this).parents('.card').find('.card-header .wpqs_checkbox_tick_wrapper').addClass('d-none');

		}

	});

	$('input[name^="wpqs_styling_settings"]:checked').parents('.card').find('.card-header .wpqs_checkbox_tick_wrapper').removeClass('d-none');

	$(".wpqs-styling-wrapper textarea").keydown(function(e) {
		if(e.keyCode === 9) { // tab was pressed
			// get caret position/selection
			var start = this.selectionStart;
			var end = this.selectionEnd;

			var $this = $(this);
			var value = $this.val();

			// set textarea value to: text before caret + tab + text after caret
			$this.val(value.substring(0, start)
				+ "\t"
				+ value.substring(end));

			// put caret at right position again (add one for the tab)
			this.selectionStart = this.selectionEnd = start + 1;

			// prevent the focus lose
			e.preventDefault();
		}
	});

	var default_btn = $('.add_to_cart_button[id^="button-quickshop-cart"]');
	var bs_btn = $('.bootstrap_add_to_cart')

	if(wpqs_style_obj.style_types == undefined){
		wpqs_style_obj.style_types = [];
	}


	if(wpqs_style_obj.style_types.indexOf("bootstrap") != -1){

		bs_btn.show();
		default_btn.hide();


	}else{

		bs_btn.hide();
		default_btn.show();

	}

	bs_btn.on('click', function(){

		default_btn.click();

	});


	$('.wpqs_options_card [name="wpqs_options"]').on('change', function(){

		var all_checkboxes = $('.wpqs_options_card [name="wpqs_options"]');

		var wpqs_options = {};

		$.each(all_checkboxes, function () {

			if($(this).prop('checked')){

				wpqs_options[$(this).val()] = 1;

			}

		});



		var data = {

			action: 'wpqs_update_options',
			'wpqs_update_options_field': wpqs_obj.nonce,
			'wpqs_options': wpqs_options

		}

		$.post(ajaxurl, data, function(response, code){


			if(code == 'success'){


				$('.wpqs_options_card .alert').removeClass('fade');

				setTimeout(function(){

					$('.wpqs_options_card .alert').addClass('fade');


				}, 5000)

			}

		});

	});




});
