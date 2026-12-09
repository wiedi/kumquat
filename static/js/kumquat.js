$(function() {
	$(".confirm-delete").on("click", function(e) {
		var form = $(this);
		e.preventDefault();
		bootbox.confirm({
			title: $('<span>').text(form.attr('data-name') + " " + (form.attr('data-value') || "")),
			message: "Are you sure?",
			buttons: {
				cancel: { label: 'Cancel', className: 'btn-secondary me-2' },
				confirm: { label: 'Confirm', className: 'btn-success' }
			},
			callback: function (result) {
				if(result) {
					form.submit()
				}
			}
		})
	})
	setTimeout(function() {
		$(".alert").each(function() { bootstrap.Alert.getOrCreateInstance(this).close(); })
	}, 1000 * 10)
	$('.show-hide-password').on('click', function() {
		$(this).toggleClass('bi-eye-slash').toggleClass('bi-eye');
		if ($(this).hasClass('bi-eye')) {
			$('.form-password :input').attr('type', 'text');
		} else {
			$('.form-password :input').attr('type', 'password');
		}
	});
	$('.generate-password').on('click', function(e) {
		e.preventDefault();
		$('.form-password input').val(generatePassword((Math.floor(Math.random() * (20 - 15)) + 15), false));
		if ($('.show-hide-password').hasClass('bi-eye-slash')) {
			$('.show-hide-password').toggleClass('bi-eye-slash').toggleClass('bi-eye');
			$('.form-password :input').attr('type', 'text');
		}
	});
	if ($("input[name='use_letsencrypt']").is(':checked')) {
		$("select[name='cert']").attr("disabled", true);
	}
	$("input[name='use_letsencrypt']").click(function(){
		if ($(this).is(':checked')) {
			$("select[name='cert']").attr("disabled", true);
		}
		else if ($(this).not(':checked')) {
			$("select[name='cert']").attr("disabled", false);
		}
	});
	/* Django workaround to submit also disabled form fields */
	$('#vhost_form').submit(function(){
		$("select[name='cert']").removeAttr('disabled');
	});
	/* Active menu item will be highlighted */
	var p = location.pathname
	$('.nav-sidebar a.nav-link').each(function() {
		var href = $(this).attr('href');
		if (href == p || (href != '/' && p.startsWith(href))) {
			$(this).addClass('active');
		}
	});
})
