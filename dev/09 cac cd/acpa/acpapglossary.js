
var CurFile = 'searchglossary.html';
var DefSearchStyle = 'o';   //'o' - OR, 'a' - AND
var PartsOfWordsSearch = 1; //1 - on, 0 - off
var PercentLimit = 1;       //The script shows pages with Accuracy > PercentLimit
var SortResult = 1;         //1 - on, 0 - off
var DefLinksPerPage = 700;
var InputLength = 50;
var ShortInputLength = 30;
var Icons ='doc,m3u,mp3,ogg,pdf,rtf,txt,wri,xls,zip';
var IconsDirectory = './acpa/';
var CatSeparator = ' | ';
var PageSeparator = ' &nbsp;';

var PagesNavigatorMaxOffset = 5;
var PrevPage = '<b class="acpanav">Previous</b><img src="./acpa/prev.gif" border="0" align="absmiddle" />';
var NextPage = '<img src="./acpa/next.gif" border="0" align="absmiddle" /><b class="acpanav">Next</b>';

var FirstTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#27245E">'+
'<p class="acpab"><img src="./acpa/ACPAl.gif" /><br /><br />This section of this interactive CD includes an index of all ACPA glossary terms.  <br /><br />Terms can be found either by going directly to the page of the letter that the term begins with or by searching all glossary terms and definitions for any portion of a word/phrase or multitude of combinations of words. <br><br><span class="menu">'+
'<a href="searchglossary.html?keys=%20&cat=1" style="text-decoration:none">A</a> | '+
'<a href="searchglossary.html?keys=%20&cat=2" style="text-decoration:none">B</a> | '+
'<a href="searchglossary.html?keys=%20&cat=3" style="text-decoration:none">C</a> | '+
'<a href="searchglossary.html?keys=%20&cat=4" style="text-decoration:none">D</a> | '+
'<a href="searchglossary.html?keys=%20&cat=5" style="text-decoration:none">E</a> | '+
'<a href="searchglossary.html?keys=%20&cat=6" style="text-decoration:none">F</a> | '+
'<a href="searchglossary.html?keys=%20&cat=7" style="text-decoration:none">G</a> | '+
'<a href="searchglossary.html?keys=%20&cat=8" style="text-decoration:none">H</a> | '+
'<a href="searchglossary.html?keys=%20&cat=9" style="text-decoration:none">I</a> | '+
'<a href="searchglossary.html?keys=%20&cat=10" style="text-decoration:none">J</a> | '+
'<a href="searchglossary.html?keys=%20&cat=11" style="text-decoration:none">K</a> | '+
'<a href="searchglossary.html?keys=%20&cat=12" style="text-decoration:none">L</a> | '+
'<a href="searchglossary.html?keys=%20&cat=13" style="text-decoration:none">M</a> | '+
'<a href="searchglossary.html?keys=%20&cat=14" style="text-decoration:none">N</a> | '+
'<a href="searchglossary.html?keys=%20&cat=15" style="text-decoration:none">O</a> | '+
'<a href="searchglossary.html?keys=%20&cat=16" style="text-decoration:none">P</a> | '+
'<a href="searchglossary.html?keys=%20&cat=17" style="text-decoration:none">Q</a> | '+
'<a href="searchglossary.html?keys=%20&cat=18" style="text-decoration:none">R</a> | '+
'<a href="searchglossary.html?keys=%20&cat=19" style="text-decoration:none">S</a> | '+
'<a href="searchglossary.html?keys=%20&cat=20" style="text-decoration:none">T</a> | '+
'<a href="searchglossary.html?keys=%20&cat=21" style="text-decoration:none">U</a> | '+
'<a href="searchglossary.html?keys=%20&cat=22" style="text-decoration:none">V</a> | '+
'<a href="searchglossary.html?keys=%20&cat=23" style="text-decoration:none">W</a> | '+
'<a href="searchglossary.html?keys=%20&cat=24" style="text-decoration:none">X</a> | '+
'<a href="searchglossary.html?keys=%20&cat=25" style="text-decoration:none">Y</a> | '+
'<a href="searchglossary.html?keys=%20&cat=26" style="text-decoration:none">Z</a>'+
'</span>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#27245E">'+
'%input%&nbsp;<input type="submit" value="Search Glossary"><br /><br />'+
'<font class="acpahelp"><p><b>Search Options:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br /><br />'+
'Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="search.html">Search Home</a> | <a href="searchglossary.html">Glossary</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">Licensing Agreement</a>  | <a href="http://www.pavement.com/" target="_blank">Pavement.com</a> | <a href="http://www.pavements4life.com/" target="_blank">Pavements4Life.com</a></font>'+
'</td></tr></form></table>';


var TopResultTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#27245E">'+
'%input%&nbsp;<input type="submit" value="New Search">'+
'</td><td bgcolor="#27245E" align="right"><img src="./acpa/ACPAr.gif" /></td></tr></form></table>'+
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Your glossary query "<b>%keys%</b>" found %found% results.</td>'+
'</tr></table>';

var LinkTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF">%num%. <strong>%captionorurl%</strong> - %description%</tr></table>';

var LinkWithoutDescTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF">%num%. <strong>%captionorurl%</strong> - %description%</tr></table>';

var NotFoundTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><ul><li>Check your spelling.'+
'<li>Try different or fewer keywords.'+
'</ul></tr></table>';

var BottomResultTemplate =
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Your glossary query "<b>%keys%</b>" found %found% results.</td>'+
'</tr><br /></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#27245E">'+
'<span class="menu"><a href="searchglossary.html?keys=%20&cat=1" style="text-decoration:none">A</a> | '+
'<a href="searchglossary.html?keys=%20&cat=2" style="text-decoration:none">B</a> | '+
'<a href="searchglossary.html?keys=%20&cat=3" style="text-decoration:none">C</a> | '+
'<a href="searchglossary.html?keys=%20&cat=4" style="text-decoration:none">D</a> | '+
'<a href="searchglossary.html?keys=%20&cat=5" style="text-decoration:none">E</a> | '+
'<a href="searchglossary.html?keys=%20&cat=6" style="text-decoration:none">F</a> | '+
'<a href="searchglossary.html?keys=%20&cat=7" style="text-decoration:none">G</a> | '+
'<a href="searchglossary.html?keys=%20&cat=8" style="text-decoration:none">H</a> | '+
'<a href="searchglossary.html?keys=%20&cat=9" style="text-decoration:none">I</a> | '+
'<a href="searchglossary.html?keys=%20&cat=10" style="text-decoration:none">J</a> | '+
'<a href="searchglossary.html?keys=%20&cat=11" style="text-decoration:none">K</a> | '+
'<a href="searchglossary.html?keys=%20&cat=12" style="text-decoration:none">L</a> | '+
'<a href="searchglossary.html?keys=%20&cat=13" style="text-decoration:none">M</a> | '+
'<a href="searchglossary.html?keys=%20&cat=14" style="text-decoration:none">N</a> | '+
'<a href="searchglossary.html?keys=%20&cat=15" style="text-decoration:none">O</a> | '+
'<a href="searchglossary.html?keys=%20&cat=16" style="text-decoration:none">P</a> | '+
'<a href="searchglossary.html?keys=%20&cat=17" style="text-decoration:none">Q</a> | '+
'<a href="searchglossary.html?keys=%20&cat=18" style="text-decoration:none">R</a> | '+
'<a href="searchglossary.html?keys=%20&cat=19" style="text-decoration:none">S</a> | '+
'<a href="searchglossary.html?keys=%20&cat=20" style="text-decoration:none">T</a> | '+
'<a href="searchglossary.html?keys=%20&cat=21" style="text-decoration:none">U</a> | '+
'<a href="searchglossary.html?keys=%20&cat=22" style="text-decoration:none">V</a> | '+
'<a href="searchglossary.html?keys=%20&cat=23" style="text-decoration:none">W</a> | '+
'<a href="searchglossary.html?keys=%20&cat=24" style="text-decoration:none">X</a> | '+
'<a href="searchglossary.html?keys=%20&cat=25" style="text-decoration:none">Y</a> | '+
'<a href="searchglossary.html?keys=%20&cat=26" style="text-decoration:none">Z</a><br><br></span>'+
'%input%&nbsp;<input type="submit" value="Search Glossary"><br /><br />'+
'<font class="acpahelp"><p><b>Search Options:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br /><br />'+
'Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="search.html">Search Home</a> | <a href="searchglossary.html">Glossary</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">Licensing Agreement</a>   | <a href="http://www.pavement.com/" target="_blank">Pavement.com</a> | <a href="http://www.pavements4life.com/" target="_blank">Pavements4Life.com</a></font>'+
'</td></tr></form></table>';
