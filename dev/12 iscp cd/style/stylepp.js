
var CurFile = 'presentations.html';
var DefSearchStyle = 'o';   //'o' - OR, 'a' - AND
var PartsOfWordsSearch = 1; //1 - on, 0 - off
var PercentLimit = 1;       //The script shows pages with Accuracy > PercentLimit
var SortResult = 1;         //1 - on, 0 - off
var DefLinksPerPage = 5;
var InputLength = 50;
var ShortInputLength = 30;
var Icons ='doc,m3u,mp3,ogg,pdf,rtf,txt,wri,xls,zip';
var IconsDirectory = '../style/';
var CatSeparator = ' | ';
var PageSeparator = ' &nbsp;';

var PagesNavigatorMaxOffset = 5;
var PrevPage = '<b>Previous</b><img src="../style/prev.gif" border="0" align="absmiddle" />';
var NextPage = '<img src="../style/next.gif" border="0" align="absmiddle" /><b >Next</b>';

var FirstTemplate =
'<div><form name="queryform" action="%formaction%">'+
'%input%&nbsp;<input type="submit" value="Search Presentation Titles and Authors"></form> </div>';


var TopResultTemplate =
'<div><form name="queryform" action="%formaction%">'+
'%input%&nbsp;<input type="submit" value="New Search"></form> </div>'+
'<div><tr>'+
'</div>';

var LinkTemplate =
'<div class="head" style="margin-left:20px"><p><br /><strong><a href="%url%" target="_blank">%captionorurl%</a></strong><br />'+
'%description%<br />'+
'Presented in %cat%<em> | Accuracy:</em> %accuracy%%<br /></p></div>';

var LinkWithoutDescTemplate =
'<div class="head" style="margin-left:20px"><p><br /><strong><a href="%url%" target="_blank">%captionorurl%</a></strong><br />'+
'Presented in %cat%<em> | Accuracy:</em> %accuracy%%<br /></p></div>';

var NotFoundTemplate =
'<table width="100%" cellpadding="12" cellspacing="0" bgcolor="#FFFFFF"><tr><td><br /><ul><li>Check your spelling.'+
'</li><li>Try different or fewer keywords.</li>'+
'</ul></td></tr></table>';

var BottomResultTemplate =
'<div>'+
'<br /><center><p class="acpapag">%pagesnav%</center></div>'+
'<div><hr /></div>';
