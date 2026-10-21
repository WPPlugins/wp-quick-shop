// JavaScript Document
jQuery(document).ready(function($){

	$('.qs-box').parents('pre.wp-block-preformatted:first').replaceWith($('.qs-box').parents('pre.wp-block-preformatted:first').html());

	$('.box-product.qs-content .qty-box').on('blur change', function(){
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


			jQuery.post(wpqs_obj.ajax_url, data, function (response) {
				//console.log(response);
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


	$('.wpqs_options_card [name^="wpqs_options"], .wpqs_options_card [name^="wpqs_linked_user_role"]').on('change', function(){

		var all_checkboxes = $('.wpqs_options_card [name^="wpqs_options"]');

		var wpqs_options = {};

		$.each(all_checkboxes, function () {

			if($(this).prop('checked')){

				wpqs_options[$(this).val()] = 1;

			}

		});



		var data = {

			action: 'wpqs_update_options',
			'wpqs_update_options_field': wpqs_obj.nonce,
			'wpqs_options': wpqs_options,
			'wpqs_linked_user_role': $('select[name^="wpqs_linked_user_role"]').val(),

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


	$('.qs_var_product').on('click', function(e){

		var link = $(this).find('td.qs-title a');

		if(link[0] != e.target){
			var product = $(this).data('product');
			$('.var_row_'+product).show();
		}

	});
	$('.qs_var_product').on('dblclick', function(e){

		var link = $(this).find('td.qs-title a');

		if(link[0] != e.target){
			var product = $(this).data('product');
			$('.var_row_'+product).hide();
		}

	});

	/* ------------------------------------------------------------------
	 * 1.4.0 – variations (per-row state), steppers, totals, AJAX add to cart
	 * ------------------------------------------------------------------ */

	var wpqs = (typeof wpqs_obj !== 'undefined') ? wpqs_obj : {i18n:{}, currency:{}};
	var i18n = wpqs.i18n || {};

	function selectionFor(productId){
		var sel = {};
		$('#var-product-' + productId).find('.qs_variation_select').each(function(){
			var name = this.name.replace('var[' + productId + '][variations][', '').replace(/\]$/, '');
			sel[name] = $(this).val();
		});
		return sel;
	}

	function findVariation(variations, sel){
		var found = null;
		if(!variations || !variations.length){ return null; }
		for(var key in sel){ if(sel.hasOwnProperty(key) && !sel[key]){ return null; } }
		$.each(variations, function(i, v){
			var ok = true;
			$.each(v.attributes || {}, function(attr, val){
				if(val !== '' && val !== sel[attr]){ ok = false; return false; }
			});
			if(ok){ found = v; return false; }
		});
		return found;
	}

	function formatMoney(n){
		var c = wpqs.currency || {};
		var dec = parseInt(c.decimals, 10); if(isNaN(dec)){ dec = 2; }
		var fixed = Math.abs(n).toFixed(dec).split('.');
		fixed[0] = fixed[0].replace(/\B(?=(\d{3})+(?!\d))/g, c.thousand_sep || ',');
		var num = fixed.join(dec > 0 ? (c.decimal_sep || '.') : '');
		return (c.format || '%1$s%2$s').replace('%1$s', c.symbol || '').replace('%2$s', num);
	}

	function clampQty($input){
		var raw = $.trim($input.val());
		var val = parseInt(raw, 10);
		var max = parseInt($input.attr('data-max'), 10);
		if(isNaN(val) || val <= 0){ $input.val(''); return 0; }
		if(max > 0 && val > max){ val = max; }
		$input.val(val);
		return val;
	}

	function recalc($form){
		var total = 0, units = 0;
		$form.find('tr[id^="product-"]').each(function(){
			var $row = $(this);
			var qty = parseInt($row.find('.qty-box').val(), 10) || 0;
			var price = parseFloat($row.attr('data-price')) || 0;
			var isVar = $row.hasClass('qs_var_product');
			var ready = !isVar || (parseInt($row.find('.variation_id').val(), 10) > 0);
			var $cell = $row.find('.qs-row-total');
			if(qty > 0 && ready){
				total += qty * price;
				units += qty;
				$cell.text(formatMoney(qty * price));
			}else{
				$cell.html('&mdash;');
			}
		});
		var $summary = $form.find('.wpqs-summary');
		if(units > 0){
			$summary.html('<span class="wpqs-summary-label">' + (i18n.order_total || 'Order total') + ':</span> <strong class="wpqs-summary-total">' + formatMoney(total) + '</strong> <span class="wpqs-summary-count">(' + units + ' ' + (i18n.items || 'items') + ')</span>').addClass('wpqs-has-items');
		}else{
			$summary.empty().removeClass('wpqs-has-items');
		}
	}

	// --- variation selects: all attributes must match, state is per row
	$('.qs_variation_select').on('change', function(){
		var $varRow = $(this).parents('tr.qs_var_product:first');
		var productId = $varRow.data('product');
		var $row = $('tr#product-' + productId);
		var $buy = $row.find('a.add_to_cart_button');
		var $varId = $row.find('.variation_id');
		var $qty = $row.find('.qty-box');
		var variation = findVariation($varRow.data('variation'), selectionFor(productId));

		if(variation){
			$varId.val(variation.variation_id);
			$buy.removeClass('disabled');
			if(variation.display_price !== undefined){ $row.attr('data-price', variation.display_price); }
			if(variation.price_html){ $row.find('.qs-price').html(variation.price_html); }
			$qty.attr('data-max', variation.max_qty ? variation.max_qty : '');
			if(variation.is_in_stock === false){ $row.find('.qs-stock').text(i18n.out_of_stock || 'Out of stock'); }
			clampQty($qty);
		}else{
			$varId.val(0);
			if(!$buy.hasClass('disabled')){ $buy.addClass('disabled'); }
		}
		recalc($row.closest('form'));
	});

	// --- per-row buy button for variable products (AJAX)
	$('.qs_var_product .add_to_cart_button').on('click', function(e){
		e.preventDefault();

		var parent_row = $(this).parents('.qs_var_product:first');
		var productId = parent_row.data('product');
		var quantity_box = parent_row.find('.qty-box');
		var quantity = clampQty(quantity_box);
		var variation_id = parent_row.find('.variation_id').val();
		var this_button = $(this);
		quantity_box.removeClass('error');
		this_button.addClass('loading');
		this_button.next('.added_to_cart').remove();

		if(quantity <= 0 || !parseInt(variation_id, 10)){
			quantity_box.addClass('error');
			this_button.removeClass('loading');
			return false;
		}

		var data = {
			"action": "wpqs_add_variation_to_cart",
			"product_id": productId,
			"variation_id": variation_id,
			"quantity": quantity,
			"variation": selectionFor(productId),
			"qs_ajax_nonce_field" : wpqs.qs_ajax_nonce
		};

		var success = '<a href="' + wpqs.cart_url + '" class="added_to_cart wc-forward" title="' + (i18n.view_cart || 'View cart') + '"></a>';

		$.post(wpqs.ajax_url, data, function(response, code){
			this_button.removeClass('loading');
			if(code == 'success' && response == 'true'){
				this_button.after(success);
				$(document.body).trigger('wc_fragment_refresh');
			}
		}).fail(function(){ this_button.removeClass('loading'); });

		return false;
	});

	// --- steppers, discoverable options toggle, totals
	$('form.wpqs-form').each(function(){
		var $form = $(this);

		function stepQty($input, dir){
			var val = parseInt($input.val(), 10) || 0;
			var min = parseInt($input.attr('data-min'), 10) || 0;
			if(dir > 0){
				val = val > 0 ? val + 1 : Math.max(min, 1);
			}else{
				val = Math.max(val - 1, 0);
			}
			$input.val(val > 0 ? val : '').trigger('change');
		}

		$form.find('.qty-box').each(function(){
			var $input = $(this);
			if($input.parent().hasClass('wpqs-stepper')){ return; }
			$input.wrap('<span class="wpqs-stepper"></span>');
			var $wrap = $input.parent();
			var $minus = $('<button type="button" class="wpqs-step wpqs-step-minus" aria-label="-">&minus;</button>');
			var $plus = $('<button type="button" class="wpqs-step wpqs-step-plus" aria-label="+">+</button>');
			$input.before($minus).after($plus);
			$minus.on('click', function(){ stepQty($input, -1); });
			$plus.on('click', function(){ stepQty($input, 1); });
			// keep the legacy "click a variable row to open its options" handler from firing here
			$wrap.on('click dblclick', function(e){ e.stopPropagation(); });
		});

		$form.on('change input', '.qty-box', function(e){
			if(e.type === 'change'){ clampQty($(this)); }
			recalc($form);
		});

		$form.find('tr.qs_var_product[id^="product-"]').each(function(){
			var $row = $(this);
			var pid = $row.data('product');
			var $btn = $('<button type="button" class="wpqs-options-toggle" aria-expanded="false"></button>').text(i18n.options || 'Options');
			$btn.on('click', function(e){
				e.stopPropagation();
				var $vr = $('.var_row_' + pid);
				var open = $vr.is(':visible');
				$vr.toggle(!open);
				$(this).attr('aria-expanded', !open);
			});
			$row.find('td.qs-title').append(' ').append($btn);
		});

		recalc($form);

		// --- AJAX bulk add to cart (falls back to the normal form post when disabled)
		$form.on('submit', function(e){
			if($form.data('ajax') === 'no' || !wpqs.ajax_url){ return; }

			var items = [], problem = '';

			$form.find('tr[id^="product-"]').each(function(){
				var $row = $(this);
				var pid = $row.data('product');
				var qty = clampQty($row.find('.qty-box'));
				if(qty <= 0){ return; }

				var item = {product_id: pid, quantity: qty, variation_id: 0, variation: {}};

				if($row.hasClass('qs_var_product')){
					var vid = parseInt($row.find('.variation_id').val(), 10) || 0;
					if(!vid){
						problem = (i18n.choose_options || 'Please choose all options for') + ' ' + $.trim($row.find('td.qs-title').clone().children().remove().end().text());
						$row.find('.qty-box').addClass('error');
						return false;
					}
					item.variation_id = vid;
					item.variation = selectionFor(pid);
				}
				items.push(item);
			});

			e.preventDefault();

			var $msg = $form.find('.qs-success');
			function say(html, cls){ $msg.html('<div class="wpqs-notice ' + cls + '">' + html + '</div>'); }

			if(problem){ say($('<span>').text(problem).html(), 'wpqs-notice-error'); return; }
			if(!items.length){ say($('<span>').text(i18n.nothing || 'Please enter a quantity for at least one item.').html(), 'wpqs-notice-error'); return; }

			var $submit = $form.find('input[type="submit"], .bootstrap_add_to_cart');
			$form.addClass('wpqs-loading');
			$submit.prop('disabled', true).addClass('loading');
			$form.find('.qty-box').removeClass('error');

			$.post(wpqs.ajax_url, {
				action: 'wpqs_bulk_add_to_cart',
				qs_ajax_nonce_field: wpqs.qs_ajax_nonce,
				items: items
			}).done(function(res){
				if(res && res.success){
					var d = res.data, html = '<strong>' + $('<span>').text(i18n.added || 'Cart updated').html() + '</strong>';
					if(d.cart_total){ html += ' &middot; ' + $('<span>').text(d.cart_total).html(); }
					html += ' <a class="wc-forward" href="' + (d.cart_url || wpqs.cart_url) + '">' + $('<span>').text(i18n.view_cart || 'View cart').html() + '</a>';
					var cls = 'wpqs-notice-ok';
					if(d.errors && d.errors.length){
						cls = 'wpqs-notice-warn';
						html += '<ul>' + $.map(d.errors, function(m){ return '<li>' + $('<span>').text(m).html() + '</li>'; }).join('') + '</ul>';
					}
					say(html, cls);
					$(document.body).trigger('wc_fragment_refresh');
				}else{
					say($('<span>').text((res && res.data && res.data.message) || i18n.error || 'Something went wrong. Please try again.').html(), 'wpqs-notice-error');
				}
			}).fail(function(){
				say($('<span>').text(i18n.error || 'Something went wrong. Please try again.').html(), 'wpqs-notice-error');
			}).always(function(){
				$form.removeClass('wpqs-loading');
				$submit.prop('disabled', false).removeClass('loading');
			});
		});
	});

	$('.qs_var_product .add_to_cart_button.disabled').on('click', function(e){
		e.preventDefault();
	})




	/* ------------------------------------------------------------------
	 * 1.5.0 – toolbar (search / category / stock), sortable headers,
	 *         client side pagination and SKU / CSV import
	 * ------------------------------------------------------------------ */
	$('form.wpqs-form').each(function(){
		var $form = $(this);
		var $tbody = $form.find('table.qs-table tbody');
		var $toolbar = $form.find('.wpqs-toolbar');
		var i18n2 = (typeof wpqs_obj !== 'undefined' && wpqs_obj.i18n) ? wpqs_obj.i18n : {};

		var state = {text: '', cat: '', stock: false, page: 1, per: parseInt($toolbar.attr('data-per-page'), 10) || 0};

		function productRows(){ return $tbody.children('tr[id^="product-"]'); }
		function varRowOf($row){
			var $n = $row.next();
			return ($n.length && ($n.attr('id') || '').indexOf('var-product-') === 0) ? $n : $();
		}

		var $pager = $('<div class="wpqs-pager" style="display:none"></div>');
		var $none = $('<div class="wpqs-no-results" style="display:none"></div>').text(i18n2.no_results || 'No products match your filters.');
		if($toolbar.length){ $form.find('#no-more-tables').append($none).append($pager); }

		function applyView(){
			var matches = [];
			productRows().each(function(){
				var $r = $(this);
				var hay = ($r.attr('data-name') || '') + ' ' + ($r.attr('data-sku') || '');
				var ok = true;
				if(state.text && hay.indexOf(state.text) === -1){ ok = false; }
				if(ok && state.cat && $r.attr('data-category') !== state.cat){ ok = false; }
				if(ok && state.stock && !(parseInt($r.attr('data-stock-qty'), 10) > 0)){ ok = false; }
				$r.data('wpqsMatch', ok);
				if(ok){ matches.push(this); }
			});

			var pages = state.per > 0 ? Math.max(1, Math.ceil(matches.length / state.per)) : 1;
			state.page = Math.min(Math.max(state.page, 1), pages);
			var visible = state.per > 0 ? matches.slice((state.page - 1) * state.per, state.page * state.per) : matches;
			var visibleCats = {};

			productRows().each(function(){
				var $r = $(this);
				var show = $.inArray(this, visible) !== -1;
				$r.toggleClass('wpqs-hidden', !show);
				var $v = varRowOf($r);
				if($v.length && !show){ $v.addClass('wpqs-hidden'); }
				if($v.length && show){ $v.removeClass('wpqs-hidden'); }
				if(show){ visibleCats[$r.attr('data-category')] = true; }
			});
			$tbody.children('tr.wpqs-category-title').each(function(){
				$(this).toggleClass('wpqs-hidden', !visibleCats[$(this).attr('data-category')]);
			});

			$none.toggle(matches.length === 0);

			if(state.per > 0 && pages > 1){
				$pager.empty()
					.append($('<button type="button" class="button wpqs-page-prev"></button>').text('‹ ' + (i18n2.prev || 'Previous')).prop('disabled', state.page <= 1))
					.append($('<span class="wpqs-page-info"></span>').text((i18n2.page || 'Page') + ' ' + state.page + ' ' + (i18n2.of || 'of') + ' ' + pages))
					.append($('<button type="button" class="button wpqs-page-next"></button>').text((i18n2.next || 'Next') + ' ›').prop('disabled', state.page >= pages))
					.show();
			}else{
				$pager.hide().empty();
			}
		}

		$pager.on('click', '.wpqs-page-prev', function(){ state.page--; applyView(); });
		$pager.on('click', '.wpqs-page-next', function(){ state.page++; applyView(); });

		if($toolbar.length){
			// the Pro search box is replaced by the toolbar search
			$form.find('.wpqs_search_box_wrapper').remove();

			// category dropdown is built from the category heading rows
			var $catRows = $tbody.children('tr.wpqs-category-title');
			var $cat = $toolbar.find('.wpqs-filter-cat');
			if($catRows.length > 1 && $cat.length){
				$cat.append($('<option value=""></option>').text(i18n2.all_categories || 'All categories'));
				$catRows.each(function(){
					$cat.append($('<option></option>').val($(this).attr('data-category')).text($.trim($(this).text())));
				});
				$cat.show();
			}

			$toolbar.on('input', '.wpqs-filter-text', function(){ state.text = $.trim($(this).val()).toLowerCase(); state.page = 1; applyView(); });
			$toolbar.on('change', '.wpqs-filter-cat', function(){ state.cat = $(this).val(); state.page = 1; applyView(); });
			$toolbar.on('change', '.wpqs-filter-stock', function(){ state.stock = $(this).prop('checked'); state.page = 1; applyView(); });

			// sortable headers
			var sortDefs = {
				'qs-title':     {attr: 'data-name', num: false},
				'qs-price':     {attr: 'data-price', num: true},
				'qs-sku-head':  {attr: 'data-sku', num: false},
				'qs-stock':     {attr: 'data-stock-qty', num: true}
			};
			var $heads = $form.find('table.qs-table thead td');
			$heads.each(function(){
				var $h = $(this);
				$.each(sortDefs, function(cls, def){
					if($h.hasClass(cls)){
						$h.data('wpqsSort', def).addClass('wpqs-sortable').attr({tabindex: 0, role: 'button', 'aria-sort': 'none'});
					}
				});
			});

			function sortBy(def, dir){
				var kids = $tbody.children().get(), out = [], block = [], n = 0;
				function cmp(a, b){
					var x = a.row.getAttribute(def.attr) || '', y = b.row.getAttribute(def.attr) || '';
					var r;
					if(def.num){ r = (parseFloat(x) || 0) - (parseFloat(y) || 0); }
					else{ r = x < y ? -1 : (x > y ? 1 : 0); }
					if(r === 0){ r = a.i - b.i; } else { r = r * dir; }
					return r;
				}
				function flush(){
					block.sort(cmp);
					$.each(block, function(_, g){ out.push(g.row); if(g.v){ out.push(g.v); } });
					block = [];
				}
				for(var i = 0; i < kids.length; i++){
					var el = kids[i], id = el.id || '';
					if($(el).hasClass('wpqs-category-title')){ flush(); out.push(el); }
					else if(id.indexOf('product-') === 0){
						var g = {row: el, v: null, i: n++};
						if(kids[i + 1] && (kids[i + 1].id || '').indexOf('var-product-') === 0){ g.v = kids[i + 1]; i++; }
						block.push(g);
					}else{ out.push(el); }
				}
				flush();
				$tbody.append(out);
			}

			$heads.on('click keydown', function(e){
				if(e.type === 'keydown' && e.which !== 13 && e.which !== 32){ return; }
				var def = $(this).data('wpqsSort');
				if(!def){ return; }
				e.preventDefault();
				var dir = ($(this).attr('aria-sort') === 'ascending') ? -1 : 1;
				$heads.attr('aria-sort', 'none').removeClass('wpqs-sort-asc wpqs-sort-desc');
				$(this).attr('aria-sort', dir === 1 ? 'ascending' : 'descending').addClass(dir === 1 ? 'wpqs-sort-asc' : 'wpqs-sort-desc');
				sortBy(def, dir);
				applyView();
			});
		}

		if($toolbar.length){ applyView(); }

		// ---- paste / CSV import
		var $import = $form.find('.wpqs-import');
		if($import.length){

			$import.find('.wpqs-import-file').on('change', function(){
				var file = this.files && this.files[0];
				if(!file || !window.FileReader){ return; }
				var reader = new FileReader();
				reader.onload = function(ev){ $import.find('.wpqs-import-text').val(ev.target.result); };
				reader.readAsText(file);
			});

			$import.find('.wpqs-import-apply').on('click', function(){
				var lines = String($import.find('.wpqs-import-text').val() || '').split(/\r?\n/);
				var filled = 0, missing = [], needOptions = [], seen = 0;

				$.each(lines, function(idx, line){
					line = $.trim(line);
					if(!line){ return; }
					var parts = line.split(/[,;\t]/);
					if(parts.length === 1){ parts = line.split(/\s+/); }
					var sku = $.trim(parts[0]).replace(/^["']|["']$/g, '').toLowerCase();
					var qty = parts.length > 1 ? parseInt($.trim(parts[parts.length - 1]).replace(/["']/g, ''), 10) : 1;
					seen++;
					if(seen === 1 && parts.length > 1 && isNaN(qty)){ return; } // header line
					if(!sku){ return; }
					if(isNaN(qty) || qty < 0){ qty = 0; }

					var $targets = productRows().filter(function(){ return $(this).attr('data-sku') === sku; });
					var variationHit = null;

					if(!$targets.length){
						$tbody.children('tr[id^="var-product-"]').each(function(){
							var list = $(this).data('variation') || [];
							for(var k = 0; k < list.length; k++){
								if(String(list[k].sku || '').toLowerCase() === sku){ variationHit = {row: $(this), v: list[k]}; return false; }
							}
						});
					}

					if($targets.length){
						$targets.each(function(){
							$(this).find('.qty-box').val(qty > 0 ? qty : '').trigger('change');
						});
						filled++;
					}else if(variationHit){
						var pid = variationHit.row.data('product');
						$.each(variationHit.v.attributes || {}, function(attr, val){
							if(val !== ''){
								variationHit.row.find('select[name="var[' + pid + '][variations][' + attr + ']"]').val(val).trigger('change');
							}
						});
						var $prow = $tbody.children('#product-' + pid).first();
						$tbody.children('tr[id^="product-"]').filter('[data-product="' + pid + '"]').find('.qty-box').val(qty > 0 ? qty : '').trigger('change');
						if(!(parseInt($prow.find('.variation_id').val(), 10) > 0)){
							needOptions.push(sku.toUpperCase());
							variationHit.row.show();
						}
						filled++;
					}else{
						missing.push(sku.toUpperCase());
					}
				});

				var $res = $import.find('.wpqs-import-result').empty();
				if(!seen){ $res.append($('<div class="wpqs-notice wpqs-notice-error"></div>').text(i18n2.import_empty || 'Nothing to import.')); return; }
				var $box = $('<div class="wpqs-notice"></div>').addClass(missing.length || needOptions.length ? 'wpqs-notice-warn' : 'wpqs-notice-ok');
				$box.append($('<div></div>').text((i18n2.import_filled || 'Filled %d row(s).').replace('%d', filled)));
				if(missing.length){ $box.append($('<div></div>').text((i18n2.import_missing || 'Not found:') + ' ' + missing.join(', '))); }
				if(needOptions.length){ $box.append($('<div></div>').text((i18n2.import_options || 'Choose the remaining options for:') + ' ' + needOptions.join(', '))); }
				$res.append($box);
				recalc($form);
			});
		}
	});


});
