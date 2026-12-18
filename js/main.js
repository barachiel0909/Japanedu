/* ===== 1. 검사 함수 (10주차) ===== */
function isValidId(id) {
  return /^[a-z0-9]{4,12}$/.test(id);
}
function isValidPassword(pw) {
  return pw.length >= 8 && /[A-Za-z]/.test(pw) && /[0-9]/.test(pw);
}
function isSamePassword(pw, pw2) {
  return pw === pw2;
}

/* 첫 번째로 틀린 항목의 문구를 돌려준다. 모두 맞으면 빈 문자열. */
function getSignupProblem(id, pw, pw2) {
  if (!isValidId(id)) return '아이디는 영문 소문자와 숫자 4~12자여야 합니다.';
  if (!isValidPassword(pw)) return '비밀번호는 8자 이상이며 영문과 숫자를 모두 포함해야 합니다.';
  if (!isSamePassword(pw, pw2)) return '비밀번호 확인이 일치하지 않습니다.';
  return '';
}

/* ===== 2. 화면 동작 (11~14주차, jQuery) ===== */
$(function () {

  /* 배포 주소를 푸터에 자동 표시 */
  var url = window.location.href.split('#')[0];
  if (url.indexOf('http') === 0) {
    $('#live-url').attr('href', url).text(url);
  } else {
    $('#live-url').text('GitHub Pages에 올리면 이곳에 주소가 표시됩니다.');
  }

  /* 모바일 메뉴 열고 닫기 */
  $('#menu-toggle').on('click', function () {
    var open = $('#site-nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });
  $('#site-nav a').on('click', function () {
    $('#site-nav').removeClass('open');
    $('#menu-toggle').attr('aria-expanded', false);
  });

  /* FAQ 펼치기와 접기 */
  $('.faq-answer').hide();
  $('.faq-question').on('click', function () {
    var $btn = $(this);
    var opened = $btn.attr('aria-expanded') === 'true';
    $btn.attr('aria-expanded', !opened);
    $btn.next('.faq-answer').stop(true, true).slideToggle(250);
  });

  /* 아이디 입력 메시지 */
  $('#userid').on('input', function () {
    var value = $('#userid').val();
    var $msg = $('#userid-msg');
    if (value.length === 0) {
      $msg.text('').removeClass('ok bad');
    } else if (isValidId(value)) {
      $msg.text('사용할 수 있는 아이디입니다.').addClass('ok').removeClass('bad');
    } else {
      $msg.text('영문 소문자와 숫자 4~12자로 입력하세요.').addClass('bad').removeClass('ok');
    }
  });

  /* 비밀번호 규칙 메시지 */
  $('#pw').on('input', function () {
    var value = $('#pw').val();
    var $msg = $('#pw-msg');
    if (value.length === 0) {
      $msg.text('').removeClass('ok bad');
    } else if (isValidPassword(value)) {
      $msg.text('사용할 수 있는 비밀번호입니다.').addClass('ok').removeClass('bad');
    } else {
      $msg.text('8자 이상, 영문과 숫자를 모두 넣으세요.').addClass('bad').removeClass('ok');
    }
    showPw2Message();
  });

  /* 비밀번호 보기 토글 */
  $('#toggle-pw').on('click', function () {
    if ($('#pw').attr('type') === 'password') {
      $('#pw').attr('type', 'text');
      $('#pw2').attr('type', 'text');
      $(this).text('숨기기');
    } else {
      $('#pw').attr('type', 'password');
      $('#pw2').attr('type', 'password');
      $(this).text('보기');
    }
  });

  /* 비밀번호 확인 메시지 (fade) */
  function showPw2Message() {
    var pw = $('#pw').val();
    var pw2 = $('#pw2').val();
    var $msg = $('#pw2-msg');
    if (pw2 === '' || isSamePassword(pw, pw2)) {
      $msg.stop(true, true).fadeOut(200);
    } else {
      $msg.text('비밀번호 확인이 일치하지 않습니다.').stop(true, true).fadeIn(200);
    }
  }
  $('#pw2').on('input', showPw2Message);

  /* 아이디만 임시 저장 (비밀번호는 저장하지 않는다) */
  $('#save-draft').on('click', function () {
    var id = $('#userid').val();
    if (!isValidId(id)) {
      $('#form-msg').text('아이디 형식을 확인하세요.').addClass('bad').removeClass('ok');
      return;
    }
    try {
      localStorage.setItem('signupDraft', JSON.stringify({ userid: id }));
      $('#form-msg').text('아이디를 임시 저장했습니다.').addClass('ok').removeClass('bad');
    } catch (e) {
      $('#form-msg').text('저장할 수 없는 환경입니다.').addClass('bad').removeClass('ok');
    }
  });

  /* 저장해 둔 아이디 불러오기 */
  try {
    var draft = JSON.parse(localStorage.getItem('signupDraft') || 'null');
    if (draft && draft.userid) { $('#userid').val(draft.userid).trigger('input'); }
  } catch (e) { /* 저장소를 쓸 수 없으면 무시 */ }

  /* 가입하기 */
  $('#signup-form').on('submit', function (event) {
    event.preventDefault();
    var id = $('#userid').val();
    var problem = getSignupProblem(id, $('#pw').val(), $('#pw2').val());
    var $msg = $('#form-msg');
    if (problem) {
      $msg.text(problem).addClass('bad').removeClass('ok');
      return;
    }
    /* 연습용: 서버로 보내지 않고 화면 상태만 바꾼다 */
    $msg.text('입력 형식이 모두 맞습니다. 가입이 완료되었습니다.').addClass('ok').removeClass('bad');
    $('#pw, #pw2').val('');
    $('#pw-msg').text('').removeClass('ok bad');
    $('#pw2-msg').hide();
    $('#welcome').text(id + '님, 반갑습니다');
    $('body').removeClass('logged-out').addClass('logged-in');
  });

  /* 로그아웃 */
  $('#logout').on('click', function () {
    $('body').removeClass('logged-in').addClass('logged-out');
    $('#form-msg').text('').removeClass('ok bad');
  });
});
